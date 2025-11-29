// resources/js/Pages/PageSection/Show.jsx
import React from 'react';
import { Link } from '@inertiajs/react';

const Show = ({ section }) => {
    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="text-muted mb-1">{section.name}</h1>
                    <p className="text-muted mb-0">Section details and usage</p>
                </div>
                <div className="d-flex gap-2">
                    <Link
                        href={route('page-sections.edit', section.id)}
                        className="btn btn-primary"
                    >
                        <i className="bx bx-edit me-2"></i>
                        Edit Section
                    </Link>
                    <Link
                        href={route('page-sections.index')}
                        className="btn btn-secondary"
                    >
                        Back to List
                    </Link>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    <div className="card mb-4">
                        <div className="card-header">
                            <h5 className="card-title mb-0">Section Information</h5>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-6">
                                    <strong>Identifier:</strong>
                                    <br />
                                    <code className="text-primary">{section.identifier}</code>
                                </div>
                                <div className="col-md-6">
                                    <strong>Status:</strong>
                                    <br />
                                    <span className={`badge ${section.is_active ? 'bg-success' : 'bg-secondary'}`}>
                                        {section.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card mb-4">
                        <div className="card-header">
                            <h5 className="card-title mb-0">HTML Template</h5>
                        </div>
                        <div className="card-body">
                            <pre className="bg-light p-3 rounded" style={{ fontSize: '14px', maxHeight: '400px', overflow: 'auto' }}>
                                {section.html_template}
                            </pre>
                        </div>
                    </div>

                    {section.css_styles && (
                        <div className="card mb-4">
                            <div className="card-header">
                                <h5 className="card-title mb-0">CSS Styles</h5>
                            </div>
                            <div className="card-body">
                                <pre className="bg-light p-3 rounded" style={{ fontSize: '14px' }}>
                                    {section.css_styles}
                                </pre>
                            </div>
                        </div>
                    )}

                    {section.javascript && (
                        <div className="card mb-4">
                            <div className="card-header">
                                <h5 className="card-title mb-0">JavaScript</h5>
                            </div>
                            <div className="card-body">
                                <pre className="bg-light p-3 rounded" style={{ fontSize: '14px' }}>
                                    {section.javascript}
                                </pre>
                            </div>
                        </div>
                    )}
                </div>

                <div className="col-lg-4">
                    <div className="card mb-4">
                        <div className="card-header">
                            <h5 className="card-title mb-0">Dynamic Fields</h5>
                        </div>
                        <div className="card-body">
                            {section.fields_config && section.fields_config.length > 0 ? (
                                <div className="list-group list-group-flush">
                                    {section.fields_config.map((field, index) => (
                                        <div key={index} className="list-group-item px-0">
                                            <div className="d-flex justify-content-between align-items-start">
                                                <div>
                                                    <strong>{field.label}</strong>
                                                    <br />
                                                    <small className="text-muted">
                                                        {field.name} • {field.type}
                                                        {field.required && <span className="text-danger"> • Required</span>}
                                                    </small>
                                                </div>
                                                <span className="badge bg-light text-dark">{field.type}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted mb-0">No fields configured</p>
                            )}
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-header">
                            <h5 className="card-title mb-0">Used In Pages</h5>
                        </div>
                        <div className="card-body">
                            {section.pages && section.pages.length > 0 ? (
                                <div className="list-group list-group-flush">
                                    {section.pages.map((page) => (
                                        <Link
                                            key={page.id}
                                            href={route('pages.show', page.id)}
                                            className="list-group-item list-group-item-action px-0"
                                        >
                                            <strong>{page.title}</strong>
                                            <br />
                                            <small className="text-muted">/{page.slug}</small>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted mb-0">Not used in any pages yet</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Show;