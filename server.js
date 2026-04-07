document.addEventListener('DOMContentLoaded', () => {
    const studentForm = document.getElementById('student-form');
    const studentTableBody = document.getElementById('student-table-body');
    const tableLoader = document.getElementById('table-loader');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.loader');

    // Fetch initial student data
    fetchStudents();

    // Handle form submission
    studentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Form states
        submitBtn.disabled = true;
        btnText.classList.add('hidden');
        btnLoader.classList.remove('hidden');

        const formData = {
            name: document.getElementById('name').value,
            major: document.getElementById('major').value,
            year: document.getElementById('year').value,
        };

        try {
            const response = await fetch('/api/students', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (result.success) {
                // Clear form
                studentForm.reset();
                
                // Add new row directly to table with animation
                appendStudentRow(result.data, true);
            } else {
                alert(result.message || 'Error adding student');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to connect to the server.');
        } finally {
            // Restore button state
            submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            btnLoader.classList.add('hidden');
        }
    });

    async function fetchStudents() {
        try {
            tableLoader.classList.remove('hidden');
            studentTableBody.innerHTML = ''; // clear initial

            const response = await fetch('/api/students');
            const result = await response.json();

            if (result.success) {
                result.data.forEach(student => {
                    appendStudentRow(student);
                });
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            studentTableBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color: var(--error);">Failed to load data.</td></tr>';
        } finally {
            tableLoader.classList.add('hidden');
        }
    }

    function appendStudentRow(student, isNew = false) {
        const row = document.createElement('tr');
        if (isNew) {
            row.classList.add('new-row');
        }

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.major}</td>
            <td><span style="background: rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 4px; font-size: 0.85rem;">${student.year}</span></td>
        `;

        studentTableBody.appendChild(row);
    }
});