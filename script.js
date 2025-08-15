let projects = [];
        let filteredProjects = [];
        let editingIndex = -1;

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            initializeFormSubmission();
            initializeSearch();
            loadProjects();
        });

        // Initialize form submission
        function initializeFormSubmission() {
            const form = document.getElementById('projectForm');
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateForm()) {
                    saveProject();
                    clearForm();
                    renderProjects();
                }
            });
        }

        // Initialize search functionality
        function initializeSearch() {
            const searchInput = document.getElementById('searchInput');
            const yearFilter = document.getElementById('yearFilter');
            
            searchInput.addEventListener('input', performSearch);
            yearFilter.addEventListener('change', performSearch);
        }

        // Validate form
        function validateForm() {
            const projectName = document.getElementById('projectName').value.trim();
            const objective = document.getElementById('objective').value.trim();
            const target = document.getElementById('target').value.trim();
            const kpi = document.getElementById('kpi').value.trim();
            const result = document.getElementById('result').value.trim();
            
            if (!projectName || !objective || !target || !kpi || !result) {
                alert('กรุณากรอกข้อมูลให้ครบถ้วน');
                return false;
            }
            
            return true;
        }

        // Save project
        function saveProject() {
            const projectData = {
                projectName: document.getElementById('projectName').value.trim(),
                objective: document.getElementById('objective').value.trim(),
                target: document.getElementById('target').value.trim(),
                kpi: document.getElementById('kpi').value.trim(),
                result: document.getElementById('result').value.trim(),
                budget2566: parseInt(document.getElementById('budget2566').value) || 0,
                budget2567: parseInt(document.getElementById('budget2567').value) || 0,
                budget2568: parseInt(document.getElementById('budget2568').value) || 0,
                budget2569: parseInt(document.getElementById('budget2569').value) || 0,
                budget2570: parseInt(document.getElementById('budget2570').value) || 0,
                createdAt: new Date().toISOString()
            };
            
            if (editingIndex >= 0) {
                projects[editingIndex] = projectData;
                editingIndex = -1;
                alert('แก้ไขข้อมูลสำเร็จ');
            } else {
                projects.push(projectData);
                alert('เพิ่มข้อมูลสำเร็จ');
            }
            
            saveToLocalStorage();
        }

        // Clear form
        function clearForm() {
            document.getElementById('projectForm').reset();
            editingIndex = -1;
            
            // Update button text
            const submitBtn = document.querySelector('#projectForm button[type="submit"]');
            submitBtn.textContent = 'เพิ่มข้อมูล';
        }

        // Load projects from localStorage
        function loadProjects() {
            const savedProjects = localStorage.getItem('educationProjects');
            if (savedProjects) {
                projects = JSON.parse(savedProjects);
            }
            renderProjects();
        }

        // Save to localStorage
        function saveToLocalStorage() {
            localStorage.setItem('educationProjects', JSON.stringify(projects));
        }

        // Render projects table
        function renderProjects() {
            const tableBody = document.getElementById('tableBody');
            const dataToRender = filteredProjects.length > 0 ? filteredProjects : projects;
            
            if (dataToRender.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="11" class="empty-state">ยังไม่มีข้อมูลโครงการ กรุณาเพิ่มข้อมูลโครงการใหม่</td></tr>';
                return;
            }
            
            tableBody.innerHTML = dataToRender.map((project, index) => {
                const originalIndex = filteredProjects.length > 0 ? projects.indexOf(project) : index;
                return `
                    <tr>
                        <td class="center">${index + 1}</td>
                        <td class="project-details">${project.projectName}</td>
                        <td class="project-details">${project.objective}</td>
                        <td class="project-details">${project.target}</td>
                        <td class="center">${formatNumber(project.budget2566)}</td>
                        <td class="center">${formatNumber(project.budget2567)}</td>
                        <td class="center">${formatNumber(project.budget2568)}</td>
                        <td class="center">${formatNumber(project.budget2569)}</td>
                        <td class="center">${formatNumber(project.budget2570)}</td>
                        <td class="project-details kpi-section">${project.kpi}</td>
                        <td class="project-details">${project.result}</td>
                        <td class="center">
                            <button class="btn btn-warning" onclick="editProject(${originalIndex})" style="margin-bottom: 5px; padding: 6px 12px; font-size: 14px;">แก้ไข</button><br>
                            <button class="btn btn-danger" onclick="deleteProject(${originalIndex})" style="padding: 6px 12px; font-size: 14px;">ลบ</button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        // Format number with comma separator
        function formatNumber(num) {
            return num ? num.toLocaleString() : '-';
        }

        // Edit project
        function editProject(index) {
            const project = projects[index];
            
            document.getElementById('projectName').value = project.projectName;
            document.getElementById('objective').value = project.objective;
            document.getElementById('target').value = project.target;
            document.getElementById('kpi').value = project.kpi;
            document.getElementById('result').value = project.result;
            document.getElementById('budget2566').value = project.budget2566 || '';
            document.getElementById('budget2567').value = project.budget2567 || '';
            document.getElementById('budget2568').value = project.budget2568 || '';
            document.getElementById('budget2569').value = project.budget2569 || '';
            document.getElementById('budget2570').value = project.budget2570 || '';
            
            editingIndex = index;
            
            // Update button text
            const submitBtn = document.querySelector('#projectForm button[type="submit"]');
            submitBtn.textContent = 'บันทึกการแก้ไข';
            
            // Scroll to form
            document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
        }

        // Delete project
        function deleteProject(index) {
            if (confirm('คุณต้องการลบโครงการนี้หรือไม่?')) {
                projects.splice(index, 1);
                saveToLocalStorage();
                renderProjects();
                alert('ลบข้อมูลสำเร็จ');
            }
        }

        // Perform search
        function performSearch() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const yearFilter = document.getElementById('yearFilter').value;
            
            filteredProjects = projects.filter(project => {
                const matchesSearch = !searchTerm || 
                    project.projectName.toLowerCase().includes(searchTerm) ||
                    project.objective.toLowerCase().includes(searchTerm) ||
                    project.target.toLowerCase().includes(searchTerm) ||
                    project.kpi.toLowerCase().includes(searchTerm) ||
                    project.result.toLowerCase().includes(searchTerm);
                
                const matchesYear = !yearFilter || 
                    (project[`budget${yearFilter}`] && project[`budget${yearFilter}`] > 0);
                
                return matchesSearch && matchesYear;
            });
            
            renderProjects();
        }

        // Clear search
        function clearSearch() {
            document.getElementById('searchInput').value = '';
            document.getElementById('yearFilter').value = '';
            filteredProjects = [];
            renderProjects();
        }