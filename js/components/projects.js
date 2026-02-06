export const projectsData = [
    {
        title: 'Folder Creator Pro',
        description: 'Beautifully designed Windows application that automatically creates folders from Excel or CSV files. Ideal for businesses, merchandisers, and warehouse managers.',
        tags: ['HTML', 'JavaScript', 'Windows', 'Excel', 'CSV'],
        image: 'https://images.unsplash.com/photo-1544396821-4dd40b938ad3?w=800&h=500&fit=crop',
        details: [
            'Excel/CSV file processing',
            'Automated folder generation',
            'Beautiful Windows UI',
            'Business workflow tool'
        ],
        link: 'https://github.com/Adii1804/FolderCreator'
    },
    {
        title: 'AI Attribute Extraction Model',
        description: 'Advanced AI model for extracting attributes from data using modern machine learning techniques and TypeScript implementation.',
        tags: ['TypeScript', 'AI', 'Machine Learning', 'Data Processing'],
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
        details: [
            'Attribute extraction AI',
            'TypeScript implementation',
            'Data processing pipeline',
            'Modern ML techniques'
        ],
        link: 'https://github.com/Adii1804/AI-Attribute-Extraction-Model'
    },
    {
        title: 'Face Recognition Attendance',
        description: 'Intelligent attendance system using face recognition technology built with Python for automated attendance tracking.',
        tags: ['Python', 'Computer Vision', 'Face Recognition', 'OpenCV'],
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop',
        details: [
            'Real-time face detection',
            'Automated attendance logging',
            'Python-based system',
            'Computer vision integration'
        ],
        link: 'https://github.com/Adii1804/Face-Recognition-Attendance'
    },
    {
        title: 'YSS ePar cha Web Platform',
        description: 'Full-stack web application built with modern JavaScript frameworks for managing organizational activities and communications.',
        tags: ['JavaScript', 'React', 'Node.js', 'Web App'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
        details: [
            'Full-stack web application',
            'Modern JavaScript stack',
            'Organizational management',
            'Real-time communications'
        ],
        link: 'https://github.com/Adii1804/yss-eparcha-web'
    },
    {
        title: 'YSS ePar cha Mobile App',
        description: 'Cross-platform mobile application built with Flutter/Dart providing mobile access to organizational features.',
        tags: ['Dart', 'Flutter', 'Mobile', 'Cross-platform'],
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
        details: [
            'Flutter mobile app',
            'Cross-platform support',
            'Native performance',
            'Modern UI/UX'
        ],
        link: 'https://github.com/Adii1804/yss-eparcha-app'
    },
    {
        title: 'Dynamic Kanban Board',
        description: 'Interactive project management tool with drag-and-drop functionality for organizing tasks and workflows.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Project Management'],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop',
        details: [
            'Drag-and-drop interface',
            'Task organization',
            'Workflow management',
            'Responsive design'
        ],
        link: 'https://github.com/Adii1804/Dynamic-Kanban-Board'
    },
    {
        title: 'Client Sales API',
        description: 'FastAPI-based sales receipt management system providing RESTful API for handling sales transactions and data.',
        tags: ['Python', 'FastAPI', 'REST API', 'Sales Management'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
        details: [
            'FastAPI framework',
            'RESTful architecture',
            'Sales receipt management',
            'Transaction processing'
        ],
        link: 'https://github.com/Adii1804/client-sales-api'
    }
];

export function renderProjects() {
    const grid = document.querySelector('#projects-container');
    if (!grid) return;

    grid.innerHTML = projectsData.map((project, index) => `
        <div class="project-card glass" style="animation: fadeIn 0.6s ease-out ${index * 0.1}s both">
            <div class="project-card-inner">
                <div class="project-card-front glass">
                    <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
                    <div class="card-content" style="padding: 2rem;">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <div class="tags">
                            ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                </div>
                <div class="project-card-back glass">
                    <h4>Key Features</h4>
                    <ul>
                        ${project.details.map(detail => `<li>✦ ${detail}</li>`).join('')}
                    </ul>
                    <a href="${project.link}" class="btn btn-primary" style="margin-top: 2rem;">View Project</a>
                </div>
            </div>
        </div>
    `).join('');
}
