import React, { useState, useEffect, useRef } from 'react';
import { router, usePage } from '@inertiajs/react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  GripVertical, 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  X,
  Blocks,
  Save,
  Upload,
  Image,
  Video,
  File,
  Boxes
} from 'lucide-react';

const SectionBuilder = () => {
    const { props } = usePage();
    const { activeSections = [], sections: availableSections = [], page, flash } = props;
    
    const [sections, setSections] = useState([]);
    const [draggedSection, setDraggedSection] = useState(null);
    const [showComponentPicker, setShowComponentPicker] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [filePreviews, setFilePreviews] = useState({});
    const [isDraggable, setIsDraggable] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const modalRef = useRef(null);

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    // Initialize sections from activeSections
    useEffect(() => {
        if (activeSections && activeSections.length > 0) {
            const formatted = activeSections.map((activeSection, index) => {
                let parsedData = {};
                
                if (activeSection.pivot?.section_data) {
                    try {
                        parsedData = JSON.parse(activeSection.pivot.section_data);
                    } catch (e) {
                        console.error('Error parsing section data:', e);
                        parsedData = {};
                    }
                }

                // Set up file previews for existing images
                const previews = {};
                Object.entries(parsedData).forEach(([key, value]) => {
                    if (typeof value === 'string' && value) {
                        // Check if it's an image file path
                        if (value.match(/\.(jpg|jpeg|png|gif|svg|webp)$/i) || 
                            value.includes('assets/img/') || 
                            value.includes('assets/images/')) {
                            previews[`${index}_${key}`] = value;
                        }
                    }
                });

                return {
                    section_id: activeSection.id,
                    pivot_id: activeSection.pivot?.id,
                    order: activeSection.pivot?.order ?? index,
                    data: parsedData,
                    isCollapsed: true,
                    files: {} // Store file objects separately
                };
            });
            
            setSections(formatted);
            // Set file previews after sections are set
            setTimeout(() => {
                const allPreviews = {};
                formatted.forEach((section, index) => {
                    Object.entries(section.data).forEach(([key, value]) => {
                        if (typeof value === 'string' && value && 
                            (value.match(/\.(jpg|jpeg|png|gif|svg|webp)$/i) || 
                             value.includes('assets/img/') || 
                             value.includes('assets/images/'))) {
                            allPreviews[`${index}_${key}`] = value;
                        }
                    });
                });
                setFilePreviews(allPreviews);
            }, 100);
        } else {
            setSections([]);
        }
    }, [activeSections]);

    const addSection = (sectionId) => {
        const selectedSection = availableSections.find(s => s.id == sectionId);
        if (!selectedSection) {
            toast.error("Section not found");
            return;
        }

        const newSection = {
            section_id: parseInt(sectionId),
            order: sections.length,
            data: {},
            isCollapsed: false,
            files: {}
        };

        // Initialize data with empty values for all fields
        if (selectedSection.fields_config) {
            selectedSection.fields_config.forEach(fieldConfig => {
                newSection.data[fieldConfig.name] = fieldConfig.type === 'checkbox' ? false : '';
            });
        }

        setSections(prev => [...prev, newSection]);
        setShowComponentPicker(false);
        toast.success(`${selectedSection.name} section added`);
    };

    const showDeleteModal = (sectionIndex) => {
        setDeleteTarget(sectionIndex);
        const modal = new window.bootstrap.Modal(modalRef.current);
        modal.show();
    };

    const confirmDelete = () => {
        if (deleteTarget === null) return;
        
        const section = sections[deleteTarget];
    
        if (section.pivot_id) {
            router.get(route('pages.sections.destroy',section.pivot_id), {
                preserveScroll: true,
                onSuccess: () => {
                    removeSectionFromState(deleteTarget);
                    toast.success("Section deleted successfully");
                },
                onError: () => {
                    toast.error("Error deleting section");
                }
            });
        } else {
            // If it's a new section, just remove from state
            removeSectionFromState(deleteTarget);
            toast.success("Section removed");
        }

        const modal = window.bootstrap.Modal.getInstance(modalRef.current);
        modal.hide();
        setDeleteTarget(null);
    };

    const removeSectionFromState = (index) => {
        const newSections = sections.filter((_, i) => i !== index);
        const withUpdatedOrder = newSections.map((section, i) => ({
            ...section,
            order: i
        }));
        setSections(withUpdatedOrder);
        
        // Clean up file previews
        const newFilePreviews = { ...filePreviews };
        Object.keys(filePreviews).forEach(key => {
            if (key.startsWith(`${index}_`)) {
                delete newFilePreviews[key];
            }
        });
        setFilePreviews(newFilePreviews);
    };

    const updateSectionData = (index, fieldName, value) => {
        const newSections = [...sections];
        if (!newSections[index]) return;
        
        newSections[index].data[fieldName] = value;
        setSections(newSections);
    };

    const handleFileUpload = (index, fieldName, file) => {
        const newSections = [...sections];
        if (!newSections[index]) return;
        
        // Store file object
        newSections[index].files[fieldName] = file;
        
        // Create preview for images
        if (file.type.startsWith('image/')) {
            const previewUrl = URL.createObjectURL(file);
            setFilePreviews(prev => ({
                ...prev,
                [`${index}_${fieldName}`]: previewUrl
            }));
        }
        
        // Also update the data field with file name for reference
        newSections[index].data[fieldName] = file.name;
        
        setSections(newSections);
    };

    const removeFile = (index, fieldName) => {
        const newSections = [...sections];
        if (!newSections[index]) return;
        
        // Remove file from section
        delete newSections[index].files[fieldName];
        newSections[index].data[fieldName] = ''; // Clear the data field
        
        // Remove preview and revoke object URL
        const previewKey = `${index}_${fieldName}`;
        if (filePreviews[previewKey] && filePreviews[previewKey].startsWith('blob:')) {
            URL.revokeObjectURL(filePreviews[previewKey]);
        }
        
        setFilePreviews(prev => {
            const newPreviews = { ...prev };
            delete newPreviews[previewKey];
            return newPreviews;
        });
        
        setSections(newSections);
    };

    const toggleSectionCollapse = (index) => {
        const newSections = [...sections];
        if (!newSections[index]) return;
        
        newSections[index].isCollapsed = !newSections[index].isCollapsed;
        setSections(newSections);
    };

    const handleSectionDragStart = (e, index) => {
        if (!isDraggable) return;
        setDraggedSection(index);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleSectionDragOver = (e) => {
        if (!isDraggable) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleSectionDrop = (e, dropIndex) => {
        if (!isDraggable) return;
        e.preventDefault();
        if (draggedSection === null) return;

        const newSections = [...sections];
        const [removed] = newSections.splice(draggedSection, 1);
        newSections.splice(dropIndex, 0, removed);
        
        const withUpdatedOrder = newSections.map((section, index) => ({
            ...section,
            order: index
        }));
        
        setSections(withUpdatedOrder);
        setDraggedSection(null);
        toast.success("Section reordered");
    };

    const getSelectedSection = (sectionId) => {
        return availableSections.find(s => s.id == sectionId);
    };

    const getFileIcon = (fileType) => {
        if (fileType.startsWith('image/')) return <Image size={16} />;
        if (fileType.startsWith('video/')) return <Video size={16} />;
        return <File size={16} />;
    };

    // Safe file type check function
    const isFileObject = (obj) => {
        return obj && 
               typeof obj === 'object' && 
               typeof obj.name === 'string' &&
               typeof obj.type === 'string' &&
               typeof obj.size === 'number';
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!page?.id) {
            toast.error("Page not found");
            return;
        }

        setIsSaving(true);

        const formData = new FormData();
        formData.append('page_id', page.id);

        // Prepare sections data
        sections.forEach((section, index) => {
            if (!section.section_id) {
                console.error('Section missing section_id:', section);
                return;
            }

            formData.append(`sections[${index}][section_id]`, section.section_id);
            formData.append(`sections[${index}][order]`, section.order);
            formData.append(`sections[${index}][section_data]`, JSON.stringify(section.data));
            
            // Append files using safe check
            if (section.files) {
                Object.entries(section.files).forEach(([fieldName, file]) => {
                    // Use safe file object check instead of instanceof
                    if (isFileObject(file)) {
                        formData.append(`sections[${index}][files][${fieldName}]`, file);
                    }
                });
            }
        });
        
        router.post(route('pages.sections.store', { page: page.id }), formData, {
            preserveScroll: true,
            onSuccess: () => {
                setIsSaving(false);
                toast.success("Sections saved successfully!");
                // Reload to get updated data
                setTimeout(() => {
                    router.reload({ only: ['activeSections', 'flash'] });
                }, 1000);
            },
            onError: (errors) => {
                setIsSaving(false);
                console.error('Save errors:', errors);
                toast.error("Error saving sections: " + (errors.message || 'Unknown error'));
            }
        });
    };

    // Clean up object URLs on unmount
    useEffect(() => {
        return () => {
            Object.values(filePreviews).forEach(previewUrl => {
                if (previewUrl.startsWith('blob:')) {
                    URL.revokeObjectURL(previewUrl);
                }
            });
        };
    }, [filePreviews]);

    return (
        <>
            <ToastContainer 
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />

            {/* Delete Confirmation Modal */}
            <div className="modal fade" ref={modalRef} tabIndex={-1}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Confirm Deletion</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <p className="mb-0">
                                Are you sure you want to delete this section? This action cannot be undone.
                            </p>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                                Cancel
                            </button>
                            <button type="button" className="btn btn-danger" onClick={confirmDelete}>
                                Delete Section
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="section-builder">
                {/* Page Builder Header - Responsive */}
                <div className="page-builder-header mb-4">
                    <div className="row align-items-center">
                        <div className="col-12 col-md-6 mb-3 mb-md-0">
                            <h1 className="text-muted">Section Builder: {page?.title}</h1>
                        </div>
                        <div className="col-12 col-md-6">
                            <div className="d-flex align-items-center justify-content-md-end gap-3 py-2 px-3 rounded-3 shadow-sm border bg-white" style={{maxWidth: "fit-content", marginLeft: 'auto'}}>
                                <div className="form-check form-switch m-0">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id="draggableToggle"
                                        checked={isDraggable}
                                        onChange={() => setIsDraggable(!isDraggable)}
                                        style={{ cursor: "pointer", height: "22px", width: "42px" }}
                                    />
                                </div>

                                <label
                                    className="form-check-label fw-semibold d-none d-sm-block"
                                    htmlFor="draggableToggle"
                                    style={{ cursor: "pointer", fontSize: "15px" }}
                                >
                                    Enable Drag & Drop
                                </label>

                                <span
                                    className={`badge ${isDraggable ? "bg-primary" : "bg-secondary"} rounded-pill`}
                                    style={{ fontSize: "12px" }}
                                >
                                    {isDraggable ? "ON" : "OFF"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <form id="section-builder-form" onSubmit={handleSubmit}>
                    <div className="card p-3 p-md-4 mb-4">
                        <div className="d-flex align-items-center gap-2 mb-3 mb-md-4">
                            <GripVertical size={18} className="text-muted" />
                            <span className="text-muted fw-medium">
                                Dynamic Zone ({sections.length} {sections.length === 1 ? "section" : "sections"})
                            </span>
                        </div>

                        <div className="d-flex flex-column gap-3">
                            {sections.map((section, sIndex) => {
                                const selectedSection = getSelectedSection(section.section_id);
                                const fields = selectedSection?.fields_config || [];
                                
                                return (
                                    <div
                                        key={sIndex}
                                        className={`section-card ${draggedSection === sIndex ? 'dragging' : ''}`}
                                        draggable={isDraggable}
                                        onDragStart={(e) => handleSectionDragStart(e, sIndex)}
                                        onDragOver={handleSectionDragOver}
                                        onDrop={(e) => handleSectionDrop(e, sIndex)}
                                    >
                                        <div className="section-header px-3 px-md-4 py-3">
                                            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-2">
                                                <div className="d-flex align-items-center gap-2 gap-md-3 flex-wrap">
                                                    {isDraggable && (
                                                        <GripVertical size={20} className="drag-handle text-muted" />
                                                    )}
                                                    <button
                                                        type="button"
                                                        className="btn btn-link p-0 text-decoration-none"
                                                        onClick={() => toggleSectionCollapse(sIndex)}
                                                    >
                                                        {section.isCollapsed ? (
                                                            <ChevronDown size={18} />
                                                        ) : (
                                                            <ChevronUp size={18} />
                                                        )}
                                                    </button>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <Boxes size={20} className="d-none d-sm-block" />
                                                        <Boxes size={18} className="d-block d-sm-none" />
                                                        <span className="fw-semibold">
                                                            {selectedSection?.name || 'Unknown Section'}
                                                        </span>
                                                        <span className="badge bg-secondary d-none d-sm-inline">Order:{sIndex + 1}</span>
                                                    </div>
                                                    {section.pivot_id && (
                                                        <span className="badge bg-primary d-none d-sm-inline">Existing</span>
                                                    )}
                                                </div>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger btn-sm ms-auto ms-md-0"
                                                    onClick={() => showDeleteModal(sIndex)}
                                                    
                                                    >
                                                    <Trash2 size={16} className="me-1" />
                                                    <span className="d-none d-sm-inline">Delete Section</span>
                                                    <span className="d-inline d-sm-none">Delete</span>
                                                </button>
                                            </div>
                                        </div>

                                        {!section.isCollapsed && selectedSection && (
                                            <div className="p-3 p-md-4">
                                                <div className="row g-3">
                                                    {fields.map((field, fIndex) => {
                                                        const previewKey = `${sIndex}_${field.name}`;
                                                        const hasFile = section.files[field.name] || filePreviews[previewKey];
                                                        const fileValue = section.files[field.name];
                                                        const currentValue = section.data[field.name] || '';              
                                                        
                                                        return (
                                                            <div key={fIndex} className="col-12">
                                                                <label className="form-label small fw-medium">
                                                                    {field.label}
                                                                    {field.required && <span className="text-danger"> *</span>}
                                                                </label>
                                                                
                                                                {field.type === 'textarea' ? (
                                                                    <textarea
                                                                        className="form-control"
                                                                        value={currentValue}
                                                                        onChange={(e) => updateSectionData(sIndex, field.name, e.target.value)}
                                                                        rows="4"
                                                                        required={field.required}
                                                                        placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                                                                    />
                                                                ) : field.type === 'select' ? (
                                                                    <select
                                                                        className="form-control"
                                                                        value={currentValue}
                                                                        onChange={(e) => updateSectionData(sIndex, field.name, e.target.value)}
                                                                        required={field.required}
                                                                    >
                                                                        <option value="">Select {field.label}</option>
                                                                        {field.options?.map(option => (
                                                                            <option key={option.value} value={option.value}>
                                                                                {option.label}
                                                                            </option>
                                                                        ))}
                                                                    </select>
                                                                ) : field.type === 'checkbox' ? (
                                                                    <div className="form-check">
                                                                        <input
                                                                            type="checkbox"
                                                                            className="form-check-input"
                                                                            checked={currentValue || false}
                                                                            onChange={(e) => updateSectionData(sIndex, field.name, e.target.checked)}
                                                                            id={`${sIndex}-${field.name}`}
                                                                        />
                                                                        <label 
                                                                            className="form-check-label"
                                                                            htmlFor={`${sIndex}-${field.name}`}
                                                                        >
                                                                            {field.label}
                                                                        </label>
                                                                    </div>
                                                                ) : field.type === 'file' ? (
                                                                    <div>
                                                                        {/* File Preview */}
                                                                        {hasFile && (
                                                                            <div className="mb-2 p-2 border rounded">
                                                                                <div className="d-flex align-items-center justify-content-between">
                                                                                    <div className="d-flex align-items-center gap-2">
                                                                                        {fileValue ? getFileIcon(fileValue.type) : <Image size={16} />}
                                                                                        <span className="small text-break">
                                                                                            {fileValue ? fileValue.name : 'Existing File'}
                                                                                        </span>
                                                                                    </div>
                                                                                    <button
                                                                                        type="button"
                                                                                        className="btn btn-sm btn-outline-danger flex-shrink-0"
                                                                                        onClick={() => removeFile(sIndex, field.name)}
                                                                                    >
                                                                                        <Trash2 size={12} />
                                                                                    </button>
                                                                                </div>
                                                                                {/* Image Preview */}
                                                                                {filePreviews[previewKey] && (
                                                                                    <img 
                                                                                        src={filePreviews[previewKey]} 
                                                                                        alt="Preview" 
                                                                                        className="img-fluid mt-2 rounded"
                                                                                        style={{ maxHeight: '100px' }}
                                                                                        onError={(e) => {
                                                                                            // Hide broken images
                                                                                            e.target.style.display = 'none';
                                                                                        }}
                                                                                    />
                                                                                )}
                                                                            </div>
                                                                        )}
                                                                        
                                                                        {/* File Input */}
                                                                        <div className="input-group">
                                                                            <input
                                                                                type="file"
                                                                                className="form-control"
                                                                                accept={field.accept || "image/*,video/*,.ico"}
                                                                                onChange={(e) => {
                                                                                    const file = e.target.files?.[0];
                                                                                    if (file) {
                                                                                        handleFileUpload(sIndex, field.name, file);
                                                                                    }
                                                                                }}
                                                                                id={`file-${sIndex}-${field.name}`}
                                                                            />
                                                                            <label 
                                                                                className="input-group-text btn btn-outline-primary" 
                                                                                htmlFor={`file-${sIndex}-${field.name}`}
                                                                            >
                                                                                <Upload size={16} />
                                                                            </label>
                                                                        </div>
                                                                        <div className="form-text">
                                                                            Accepted: Images, Videos, Icons (Max: 3MB)
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    <input
                                                                        type={field.type}
                                                                        className="form-control"
                                                                        value={currentValue}
                                                                        onChange={(e) => updateSectionData(sIndex, field.name, e.target.value)}
                                                                        required={field.required}
                                                                        placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                                                                    />
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}

                                        {!section.isCollapsed && !selectedSection && (
                                            <div className="p-3 p-md-4">
                                                <div className="alert alert-warning m-0">
                                                    Section template not found. Please select a valid section.
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {(showComponentPicker || sections.length === 0) && (
                                <div className="component-picker-card">
                                    <div className="component-picker-header px-3 px-md-4 py-3">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <span className="fw-semibold text-primary">
                                                Section Library
                                            </span>
                                            {sections.length > 0 && (
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-link text-muted p-0"
                                                    onClick={() => setShowComponentPicker(false)}
                                                >
                                                    <X size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <div className="p-3 p-md-4">
                                        <p className="text-center text-muted mb-4">
                                            {sections.length === 0 ? "Start by picking your first section" : "Pick a section to add"}
                                        </p>
                                        <div className="row g-2 g-md-3 justify-content-center">
                                            {availableSections.map((section) => (
                                                <div key={section.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
                                                    <button
                                                        type="button"
                                                        className="component-btn btn btn-light w-100 p-2 p-md-3 d-flex flex-column align-items-center"
                                                        onClick={() => addSection(section.id)}
                                                    >
                                                        <div className="mb-1 mb-md-2">
                                                            <Blocks size={20} className="d-md-none" />
                                                            <Blocks size={24} className="d-none d-md-block" />
                                                        </div>
                                                        <div className="small fw-medium text-center">{section.name}</div>
                                                        <div className="text-muted text-center d-none d-sm-block" style={{ fontSize: '0.7rem' }}>
                                                            {section.identifier}
                                                        </div>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {sections.length > 0 && !showComponentPicker && (
                                <div className="text-center py-2">
                                    <button
                                        type="button"
                                        className="btn btn-outline-dark py-2 px-4 px-md-5"
                                        onClick={() => setShowComponentPicker(true)}
                                    >
                                        <Plus size={16} className="me-2" />
                                        <span className="d-none d-sm-inline">Add Section Components</span>
                                        <span className="d-inline d-sm-none">Add Section</span>
                                    </button>
                                </div>
                            )}
                            <div className="col-md-3">
                                {sections.length > 0 && (
                                    <div className="text-center text-md-start mt-3">
                                        <button
                                            type="submit"
                                            className="btn btn-lg btn-primary w-100 w-md-auto"
                                            disabled={isSaving}
                                            style={{ minWidth: "130px" }}
                                        >
                                            {isSaving ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" />
                                                    Saving...
                                                </>
                                            ) : (
                                                <>
                                                    <Save size={16} className="me-2" />
                                                    Save All Sections
                                                </>
                                            )}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
};

export default SectionBuilder;