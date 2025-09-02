document.addEventListener('DOMContentLoaded', function () {
    // Table information data
    const tableInfo = {
        'HOTEL': {
            description: 'Stores information about each hotel in the chain including location and contact details.',
            purpose: 'Central entity representing hotel locations',
            relationships: ['One hotel has many rooms', 'One hotel employs many employees']
        },
        'ROOM': {
            description: 'Contains details about rooms in each hotel including type, capacity, and pricing.',
            purpose: 'Manages room inventory and pricing',
            relationships: ['Many rooms belong to one hotel', 'One room can have many reservations (over time)']
        },
        'GUEST': {
            description: 'Maintains guest profiles with personal and contact information.',
            purpose: 'Customer relationship management',
            relationships: ['One guest can make many reservations']
        },
        'RESERVATION': {
            description: 'Records booking information linking guests to rooms with dates and amounts.',
            purpose: 'Core business transaction tracking',
            relationships: ['Many reservations from one guest', 'Many reservations for one room', 'One reservation can include many services']
        },
        'EMPLOYEE': {
            description: 'Stores staff information for each hotel including position and salary.',
            purpose: 'Human resource management',
            relationships: ['Many employees work at one hotel']
        },
        'SERVICE': {
            description: 'Catalog of additional services offered by the hotels.',
            purpose: 'Service offerings management',
            relationships: ['One service can be used in many reservations']
        },
        'RESERVATION_SERVICE': {
            description: 'Junction table linking reservations to services with quantities and costs.',
            purpose: 'Manages many-to-many relationship between reservations and services',
            relationships: ['Links reservations with services']
        }
    };

    // Hover effects for tables
    const tables = document.querySelectorAll('.table');
    tables.forEach(table => {
        table.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-3px) scale(1.02)';
            this.style.zIndex = '10';
        });
        table.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.zIndex = '1';
        });
    });

    // Click functionality for table details
    const tableHeaders = document.querySelectorAll('.table-header');
    tableHeaders.forEach(header => {
        header.addEventListener('click', function () {
            const tableName = this.textContent;
            showTableDetails(tableName);
        });
    });

    function showTableDetails(tableName) {
        const info = tableInfo[tableName];
        if (info) {
            const alertMessage = `
${tableName} Table Details

Description: ${info.description}

Purpose: ${info.purpose}

Relationships:
${info.relationships.map(rel => `• ${rel}`).join('\n')}

Click on any field to see data type information!`;
            alert(alertMessage);
        }
    }

    // Field click functionality
    const fields = document.querySelectorAll('.field');
    fields.forEach(field => {
        field.addEventListener('click', function () {
            const fieldName = this.querySelector('.field-name').textContent;
            const fieldType = this.querySelector('.field-type').textContent;
            const isPrimaryKey = this.classList.contains('primary-key');
            const isForeignKey = this.classList.contains('foreign-key');

            let keyInfo = '';
            if (isPrimaryKey && isForeignKey) {
                keyInfo = '\n(Primary Key & Foreign Key - part of composite key)';
            } else if (isPrimaryKey) {
                keyInfo = '\n(Primary Key - unique identifier)';
            } else if (isForeignKey) {
                keyInfo = '\n(Foreign Key - references another table)';
            }

            alert(`Field: ${fieldName}\nData Type: ${fieldType}${keyInfo}`);
        });
        field.style.cursor = 'pointer';
    });

    // Zoom functionality
    let currentZoom = 1;
    const diagram = document.getElementById('diagram');

    diagram.addEventListener('wheel', function (e) {
        e.preventDefault();

        const zoomFactor = 0.1;
        const rect = diagram.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        if (e.deltaY < 0) {
            // Zoom in
            currentZoom = Math.min(currentZoom + zoomFactor, 2);
        } else {
            // Zoom out
            currentZoom = Math.max(currentZoom - zoomFactor, 0.5);
        }

        // Correction: apply zoom visually
        diagram.style.transformOrigin = `${mouseX}px ${mouseY}px`;
        diagram.style.transform = `scale(${currentZoom})`;
    });

    // Optional: Zoom in/out buttons
    const zoomInBtn = document.getElementById('zoom-in');
    const zoomOutBtn = document.getElementById('zoom-out');
    if (zoomInBtn && zoomOutBtn) {
        zoomInBtn.addEventListener('click', function () {
            currentZoom = Math.min(currentZoom + 0.1, 2);
            diagram.style.transformOrigin = 'center center';
            diagram.style.transform = `scale(${currentZoom})`;
        });
        zoomOutBtn.addEventListener('click', function () {
            currentZoom = Math.max(currentZoom - 0.1, 0.5);
            diagram.style.transformOrigin = 'center center';
            diagram.style.transform = `scale(${currentZoom})`;
        });
    }
});