// resources/js/Pages/PageSection/Create.jsx
import React, { useEffect, useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import CodeEditor from '@/Components/Fields/CodeEditor';
import JsonEditor from '@/Components/Fields/JsonEditor';

const Create = () => {
    const { data, setData, post, errors, processing } = useForm({
        name: '',
        identifier: '',
        html_template: '',
        fields_config: '[]',
        css_styles: '',
        javascript: '',
        is_active: true
    });

    const [jsonError, setJsonError] = useState('');

    useEffect(() => {
        if (data.name) {
            const generatedIdentifier = data.name
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '_')
                .replace(/_+/g, '_')
                .replace(/^_+|_+$/g, '');
            
            setData('identifier', generatedIdentifier);
        }
    }, [data.name]);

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
            post(route('page-sections.store'), {
                ...data,
                fields_config: parsedFieldsConfig // Send as array, not string
            });
            
        } catch (error) {
            setJsonError(error.message || 'Invalid JSON format in fields configuration');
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
            name: "title",
            type: "text",
            label: "Title",
            required: true,
            placeholder: "Main heading text"
        },
        {
            name: "description",
            type: "textarea",
            label: "Description",
            required: false,
            placeholder: "Subheading text"
        },
        {
            name: "image",
            type: "file",
            label: "Image",
            required: false,
        },
    ];

const loadDefaultTemplate = () => {
setData({
...data,
html_template: 
`<section class="about_panel2" data-aos="fade-up" data-aos-delay="300">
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
fields_config: JSON.stringify(defaultFieldsConfig, null, 2),
css_styles: 
`/* About Panel Styles */
.about_panel2 {
    padding: 80px 0;
    background: #fff;
}

.about_panel2 .inner-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}`,
javascript: 
`<script async defer src="https://buttons.github.io/buttons.js"></script>`
});
};

const fieldsAdd = () => {
    setData({
        ...data,
        fields_config: JSON.stringify(heroFieldsConfig, null, 2),
    });
};

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="text-muted mb-1">Create Page Section</h1>
                    <p className="text-muted mb-0">Create a reusable section template with dynamic fields</p>
                </div>
            </div>
            
            <div className="card mb-4">
                <div className="card-header">
                    <h5 className="card-title mb-0">Quick Start Templates</h5>
                </div>
                <div className="card-body">
                    <div className="d-flex gap-2 flex-wrap">
                        <button 
                            type="button" 
                            className="btn btn-outline-primary"
                            onClick={loadDefaultTemplate}
                        >
                            <i className="bx bx-layout me-2"></i>
                            Example
                        </button>
                        <button 
                            type="button" 
                            className="btn btn-outline-success"
                            onClick={fieldsAdd}
                        >
                            <i className="bx bx-slider-alt me-2"></i>
                            Add Title, Desc, Img Fields
                        </button>
                    </div>
                    <div className="mt-3">
                        <small className="text-muted">
                            Templates include pre-configured HTML, CSS, JavaScript, and field configurations.
                        </small>
                    </div>
                </div>
            </div>

            <div className="card">
                <form onSubmit={handleSubmit}>
                    <div className="card-body">
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Section Name <span className='text-danger'>*</span></label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="About Panel Section"
                                />
                                {errors.name && <div className="text-danger small">{errors.name}</div>}
                                <div className="form-text">A descriptive name for this section template</div>
                            </div>

                            <div className="mb-3 col-md-6">
                                <label className="form-label">Unique Identifier <span className='text-danger'>*</span></label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={data.identifier}
                                    onChange={e => setData('identifier', e.target.value)}
                                    placeholder="about_panel"
                                />
                                {errors.identifier && <div className="text-danger small">{errors.identifier}</div>}
                                <div className="form-text">Unique slug for referencing this section in code</div>
                            </div>

                            <div className="mb-3 col-12">
                                <label className="form-label d-flex justify-content-between align-items-center">
                                    <span>HTML Template *</span>
                                    <small className="text-muted">Use {'{variable_name}'} for dynamic fields</small>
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
                                    Write your HTML template using {'{curly_braces}'} for dynamic field placeholders
                                </div>
                            </div>

                            <div className="mb-3 col-12">
                                <label className="form-label d-flex justify-content-between align-items-center">
                                    <span>Fields Configuration *</span>
                                    <small className="text-muted">JSON array defining the dynamic fields</small>
                                </label>
                                <JsonEditor
                                    value={data.fields_config}
                                    onChange={(value) => setData('fields_config', value)}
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
                                    Supported types: text, textarea, number, email, url, select, checkbox, radio, file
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
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Creating Section...
                                    </>
                                ) : (
                                    <>
                                        <i className="bx bx-plus me-2"></i>
                                        Create Section
                                    </>
                                )}
                            </button>
                            <Link
                                href={route('page-sections.index')} 
                                className="btn btn-secondary px-4"
                            >
                                <i className="bx bx-arrow-back me-2"></i>
                                Back to Sections
                            </Link>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
};

export default Create;