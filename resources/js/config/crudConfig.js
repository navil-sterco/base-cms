// resources/js/config/crudConfig.js
export const crudConfig = {
  // Degree Module
  degree: {
    title: 'Degrees',
    icon: 'bx bxs-graduation',
    fields: [
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        placeholder: 'Bachelor Of Technology',
        required: true,
        index: true,
        searchable: true,
        sortable: true
      },
      {
        name: 'short_name', 
        label: 'Short Name',
        type: 'text',
        placeholder: 'B.Tech',
        required: false,
        index: true,
        searchable: true
      }
    ]
  },

  // Testimonials Module
  testimonial: {
    title: 'Testimonials',
    icon: 'bx bxs-quote-alt-left',
    fields: [
      {
        name: 'client_name',
        label: 'Client Name',
        type: 'text',
        placeholder: 'John Doe',
        required: true,
        index: true,
        searchable: true
      },
      {
        name: 'company',
        label: 'Company',
        type: 'text', 
        placeholder: 'ABC Corp',
        required: false,
        index: true
      },
      {
        name: 'testimonial',
        label: 'Testimonial',
        type: 'textarea',
        placeholder: 'What they said...',
        required: true,
        index: false
      },
      {
        name: 'rating',
        label: 'Rating',
        type: 'select',
        options: [
          { value: 1, label: '1 Star' },
          { value: 2, label: '2 Stars' },
          { value: 3, label: '3 Stars' },
          { value: 4, label: '4 Stars' },
          { value: 5, label: '5 Stars' }
        ],
        required: true,
        index: true
      },
      {
        name: 'is_featured',
        label: 'Featured',
        type: 'checkbox',
        default: false,
        index: true
      }
    ]
  },

  // Events/Happenings Module
  happening: {
    title: 'Events & Happenings',
    icon: 'bx bxs-calendar-event',
    fields: [
      {
        name: 'title',
        label: 'Event Title',
        type: 'text',
        placeholder: 'Annual Tech Conference',
        required: true,
        index: true,
        searchable: true
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        placeholder: 'Event details...',
        required: true,
        index: false
      },
      {
        name: 'date',
        label: 'Event Date',
        type: 'date',
        required: true,
        index: true,
        sortable: true
      },
      {
        name: 'location',
        label: 'Location',
        type: 'text',
        placeholder: 'Virtual/Physical location',
        required: false,
        index: true
      },
      {
        name: 'is_published',
        label: 'Published',
        type: 'checkbox',
        default: true,
        index: true
      }
    ]
  },

  // Blog Module Example
  blog: {
    title: 'Blog Posts',
    icon: 'bx bxs-news',
    fields: [
      {
        name: 'title',
        label: 'Blog Title',
        type: 'text',
        placeholder: 'Enter blog title',
        required: true,
        index: true,
        searchable: true
      },
      {
        name: 'slug',
        label: 'Slug',
        type: 'text',
        placeholder: 'url-friendly-slug',
        required: true,
        index: true
      },
      {
        name: 'content',
        label: 'Content',
        type: 'textarea',
        placeholder: 'Blog content...',
        required: true,
        index: false
      },
      {
        name: 'published_at',
        label: 'Publish Date',
        type: 'datetime-local',
        required: true,
        index: true
      },
      {
        name: 'is_published',
        label: 'Published',
        type: 'checkbox',
        default: false,
        index: true
      }
    ]
  }
};

// Helper functions
export const getCrudConfig = (module) => {
  return crudConfig[module] || null;
};

export const getAvailableModules = () => {
  return Object.keys(crudConfig);
};

export const getIndexFields = (module) => {
  const config = getCrudConfig(module);
  return config ? config.fields.filter(field => field.index) : [];
};

export const getSearchableFields = (module) => {
  const config = getCrudConfig(module);
  return config ? config.fields.filter(field => field.searchable).map(field => field.name) : [];
};