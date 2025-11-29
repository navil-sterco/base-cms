// resources/js/Pages/PageSection/Edit.jsx
import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import CodeEditor from '@/Components/Fields/CodeEditor';
import JsonEditor from '@/Components/Fields/JsonEditor';

const Edit = ({ section }) => {
    // Helper function to safely convert fields_config to string for editing
    const getFieldsConfigValue = (config) => {
        if (typeof config === 'string') {
            try {
                // If it's already a string, validate it's proper JSON
                JSON.parse(config);
                return config;
            } catch (error) {
                // If invalid JSON string, stringify it
                return JSON.stringify(config, null, 2);
            }
        }
        if (Array.isArray(config) || typeof config === 'object') {
            return JSON.stringify(config, null, 2);
        }
        return '[]';
    };

    const { data, setData, put, errors, processing } = useForm({
        name: section?.name || '',
        identifier: section?.identifier || '',
        html_template: section?.html_template || '',
        fields_config: getFieldsConfigValue(section?.fields_config),
        css_styles: section?.css_styles || '',
        javascript: section?.javascript || '',
        is_active: section?.is_active ?? true
    });
    

    const [jsonError, setJsonError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        try {
            let parsedFieldsConfig = [];
            
            // Parse fields_config back to array for submission
            if (data.fields_config && data.fields_config.trim()) {
                parsedFieldsConfig = JSON.parse(data.fields_config);
                
                // Ensure it's an array
                if (!Array.isArray(parsedFieldsConfig)) {
                    throw new Error('Fields config must be an array');
                }
            }
            
            setJsonError('');
            
            // Submit with parsed array
            put(route('page-sections.update', section.id), {
                ...data,
                fields_config: parsedFieldsConfig // Send as array, not string
            });
            
        } catch (error) {
            setJsonError(error.message || 'Invalid JSON format in fields configuration');
        }
    };

    // Update the onChange handler to work with string values for editing
    const handleFieldsConfigChange = (value) => {
        setData('fields_config', value);
        
        // Real-time validation
        if (value && value.trim()) {
            try {
                const parsed = JSON.parse(value);
                if (!Array.isArray(parsed)) {
                    setJsonError('Fields config must be an array');
                } else {
                    setJsonError('');
                }
            } catch (error) {
                setJsonError('Invalid JSON format');
            }
        } else {
            setJsonError('');
        }
    };

    const defaultFieldsConfig = [
        {
            name: "title",
            type: "text",
            label: "Title",
            required: true,
            placeholder: "Enter title here"
        },
        {
            name: "description", 
            type: "textarea",
            label: "Description",
            required: false,
            placeholder: "Enter description here"
        },
        {
            name: "image",
            type: "text",
            label: "Image URL",
            required: false,
            placeholder: "https://example.com/image.jpg"
        }
    ];

    const heroFieldsConfig = [
        {
            name: "heading",
            type: "text",
            label: "Heading",
            required: true,
            placeholder: "Main heading text"
        },
        {
            name: "subheading",
            type: "textarea",
            label: "Subheading",
            required: false,
            placeholder: "Subheading text"
        },
        {
            name: "button_text",
            type: "text",
            label: "Button Text",
            required: false,
            placeholder: "Click me"
        },
        {
            name: "button_url",
            type: "text",
            label: "Button URL",
            required: false,
            placeholder: "https://example.com"
        },
        {
            name: "hero_image",
            type: "text",
            label: "Hero Image URL",
            required: false,
            placeholder: "https://example.com/hero.jpg"
        }
    ];

    const loadDefaultTemplate = () => {
        setData({
            ...data,
            html_template: `<section class="about_panel2" data-aos="fade-up" data-aos-delay="300">
    <div class="inner-container">
        <figure>
            <img src="{image}" alt="{title}" class="img-fluid w-100">
        </figure>
        <div class="about_panel2_text1" data-aos="fade-up" data-aos-delay="400">
            <div class="col-lg-10 mx-auto">
                <em>{title}</em>
                <p>{description}</p>
            </div>
        </div>
    </div>
</section>`,
            fields_config: JSON.stringify(defaultFieldsConfig, null, 2)
        });
        setJsonError('');
    };

    const loadHeroTemplate = () => {
        setData({
            ...data,
            html_template: `<section class="hero-section">
    <div class="container">
        <div class="row align-items-center min-vh-80">
            <div class="col-lg-6">
                <h1 class="hero-title">{heading}</h1>
                <p class="hero-subtitle lead">{subheading}</p>
                <div class="hero-actions">
                    <a href="{button_url}" class="btn btn-primary btn-lg">
                        {button_text}
                    </a>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="hero-image">
                    <img src="{hero_image}" alt="{heading}" class="img-fluid">
                </div>
            </div>
        </div>
    </div>
</section>`,
            fields_config: JSON.stringify(heroFieldsConfig, null, 2)
        });
        setJsonError('');
    };

    const loadCTATemplate = () => {
        setData({
            ...data,
            html_template: `<section class="cta-section">
    <div class="container">
        <div class="cta-content text-center">
            <h2>{heading}</h2>
            <p>{description}</p>
            <div class="cta-buttons">
                <a href="{primary_button_url}" class="btn btn-primary btn-lg">
                    {primary_button_text}
                </a>
                <a href="{secondary_button_url}" class="btn btn-outline-secondary btn-lg">
                    {secondary_button_text}
                </a>
            </div>
        </div>
    </div>
</section>`,
            fields_config: JSON.stringify([
                {
                    name: "heading",
                    type: "text",
                    label: "Heading",
                    required: true,
                    placeholder: "Ready to get started?"
                },
                {
                    name: "description",
                    type: "textarea", 
                    label: "Description",
                    required: false,
                    placeholder: "Join thousands of satisfied customers today."
                },
                {
                    name: "primary_button_text",
                    type: "text",
                    label: "Primary Button Text",
                    required: false,
                    placeholder: "Get Started"
                },
                {
                    name: "primary_button_url",
                    type: "text",
                    label: "Primary Button URL", 
                    required: false,
                    placeholder: "https://example.com/signup"
                },
                {
                    name: "secondary_button_text",
                    type: "text",
                    label: "Secondary Button Text",
                    required: false,
                    placeholder: "Learn More"
                },
                {
                    name: "secondary_button_url", 
                    type: "text",
                    label: "Secondary Button URL",
                    required: false,
                    placeholder: "https://example.com/about"
                }
            ], null, 2)
        });
        setJsonError('');
    };

    const extractVariables = (html) => {
        if (!html) return [];
        const matches = html.match(/{([^}]+)}/g) || [];
        return [...new Set(matches)];
    };

    if (!section) {
        return (
            <div className="card">
                <div className="card-body text-center py-5">
                    <div className="text-muted">
                        <i className="bx bx-error-circle bx-lg mb-3"></i>
                        <h5>Section not found</h5>
                        <p>The page section you're trying to edit doesn't exist.</p>
                        <Link href={route('page-sections.index')} className="btn btn-primary">
                            <i className="bx bx-arrow-back me-2"></i>
                            Back to Sections
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="text-muted mb-1">Edit Page Section</h1>
                    <p className="text-muted mb-0">Update section template and field configuration</p>
                </div>
                <Link 
                    href={route('page-sections.index')} 
                    className="btn btn-secondary"
                >
                    <i className="bx bx-arrow-back me-2"></i>
                    Back to Sections
                </Link>
            </div>

            {/* Quick Templates Card */}
            <div className="card mb-4">
                <div className="card-header">
                    <h5 className="card-title mb-0">Quick Templates</h5>
                </div>
                <div className="card-body">
                    <div className="d-flex gap-2 flex-wrap">
                        <button 
                            type="button" 
                            className="btn btn-outline-primary"
                            onClick={loadDefaultTemplate}
                        >
                            <i className="bx bx-layout me-2"></i>
                            About Panel
                        </button>
                        <button 
                            type="button" 
                            className="btn btn-outline-success"
                            onClick={loadHeroTemplate}
                        >
                            <i className="bx bx-slider-alt me-2"></i>
                            Hero Section
                        </button>
                        <button 
                            type="button" 
                            className="btn btn-outline-info"
                            onClick={loadCTATemplate}
                        >
                            <i className="bx bx-call-to-action me-2"></i>
                            CTA Section
                        </button>
                    </div>
                    <div className="mt-2">
                        <small className="text-muted">
                            Templates will replace your current HTML and fields configuration
                        </small>
                    </div>
                </div>
            </div>

            <div className="card">
                <form onSubmit={handleSubmit}>
                    <div className="card-body">
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Section Name *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="About Panel Section"
                                    required
                                />
                                {errors.name && <div className="text-danger small">{errors.name}</div>}
                                <div className="form-text">A descriptive name for this section template</div>
                            </div>

                            <div className="mb-3 col-md-6">
                                <label className="form-label">Unique Identifier *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={data.identifier}
                                    onChange={e => setData('identifier', e.target.value)}
                                    placeholder="about_panel2"
                                    required
                                />
                                {errors.identifier && <div className="text-danger small">{errors.identifier}</div>}
                                <div className="form-text">Unique slug for referencing this section in code</div>
                            </div>

                            <div className="mb-3 col-12">
                                <label className="form-label d-flex justify-content-between align-items-center">
                                    <span>HTML Template *</span>
                                    <small className="text-muted">
                                        {extractVariables(data.html_template).length} variables detected
                                    </small>
                                </label>
                                <CodeEditor
                                    value={data.html_template}
                                    onChange={(value) => setData('html_template', value)}
                                    language="html"
                                    placeholder={`<section class="my-section">\n  <h1>{title}</h1>\n  <p>{description}</p>\n</section>`}
                                    height="300px"
                                />
                                {errors.html_template && <div className="text-danger small">{errors.html_template}</div>}
                                <div className="form-text">
                                    Use {'{curly_braces}'} for dynamic field placeholders. 
                                    Detected variables: {extractVariables(data.html_template).map(v => v.replace(/[{}]/g, '')).join(', ') || 'None'}
                                </div>
                            </div>

                            <div className="mb-3 col-12">
                                <label className="form-label d-flex justify-content-between align-items-center">
                                    <span>Fields Configuration *</span>
                                    <small className="text-muted">JSON array defining the dynamic fields</small>
                                </label>
                                <JsonEditor
                                    value={data.fields_config}
                                    onChange={handleFieldsConfigChange}
                                    placeholder={JSON.stringify([
                                        {
                                            "name": "title",
                                            "type": "text", 
                                            "label": "Title",
                                            "required": true,
                                            "placeholder": "Enter title"
                                        }
                                    ], null, 2)}
                                    height="250px"
                                />
                                {jsonError && <div className="text-danger small">{jsonError}</div>}
                                {errors.fields_config && <div className="text-danger small">{errors.fields_config}</div>}
                                <div className="form-text">
                                    Define the dynamic fields that will be editable when using this section. 
                                    Must be a valid JSON array.
                                </div>
                            </div>

                            <div className="mb-3 col-12">
                                <label className="form-label">CSS Styles</label>
                                <CodeEditor
                                    value={data.css_styles}
                                    onChange={(value) => setData('css_styles', value)}
                                    language="css"
                                    placeholder=".my-section { color: #333; font-size: 16px; }"
                                    height="200px"
                                />
                                {errors.css_styles && <div className="text-danger small">{errors.css_styles}</div>}
                                <div className="form-text">Optional CSS styles that will be applied to this section</div>
                            </div>

                            <div className="mb-3 col-12">
                                <label className="form-label">JavaScript</label>
                                <CodeEditor
                                    value={data.javascript}
                                    onChange={(value) => setData('javascript', value)}
                                    language="javascript"
                                    placeholder="console.log('Section loaded'); // Your custom JavaScript here"
                                    height="200px"
                                />
                                {errors.javascript && <div className="text-danger small">{errors.javascript}</div>}
                                <div className="form-text">Optional JavaScript that will run with this section</div>
                            </div>

                            <div className="mb-3 col-12">
                                <div className="form-check form-switch">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={data.is_active}
                                        onChange={e => setData('is_active', e.target.checked)}
                                        role="switch"
                                    />
                                    <label className="form-check-label fw-medium">Active Section</label>
                                </div>
                                <div className="form-text">Inactive sections won't be available for use in pages</div>
                            </div>
                        </div>

                        <div className="mt-4 pt-3 border-top">
                            <button 
                                type="submit" 
                                className="btn btn-primary me-2 px-4"
                                disabled={processing || !!jsonError}
                            >
                                {processing ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Updating Section...
                                    </>
                                ) : (
                                    <>
                                        <i className="bx bx-save me-2"></i>
                                        Update Section
                                    </>
                                )}
                            </button>
                            <Link 
                                href={route('page-sections.index')} 
                                className="btn btn-secondary px-4"
                            >
                                <i className="bx bx-x me-2"></i>
                                Cancel
                            </Link>
                        </div>
                    </div>
                </form>
            </div>

            {/* Variables Helper Card */}
            {extractVariables(data.html_template).length > 0 && (
                <div className="card mt-4">
                    <div className="card-header">
                        <h6 className="card-title mb-0">
                            <i className="bx bx-code-alt me-2"></i>
                            Template Variables
                        </h6>
                    </div>
                    <div className="card-body">
                        <p className="text-muted mb-3">
                            The following variables are used in your HTML template. Make sure they are defined in your fields configuration.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            {extractVariables(data.html_template).map((variable, index) => (
                                <code key={index} className="bg-light px-2 py-1 rounded border">
                                    {variable}
                                </code>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Edit;