  // DOM Elements
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');
        const browseBtn = document.getElementById('browseBtn');
        const fileList = document.getElementById('fileList');
        const submitBtn = document.getElementById('submitBtn');
        const cancelBtn = document.getElementById('cancelBtn');
        const notification = document.getElementById('notification');
        const statusRadios = document.querySelectorAll('input[name="status"]');
        
        // Files array to store uploaded files
        let uploadedFiles = [];
        
        // Event Listeners
        browseBtn.addEventListener('click', () => fileInput.click());
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            handleFiles(files);
        });
        
        fileInput.addEventListener('change', (e) => {
            const files = e.target.files;
            handleFiles(files);
        });
        
        submitBtn.addEventListener('click', handleSubmit);
        cancelBtn.addEventListener('click', handleCancel);
        
        // Handle file selection
        function handleFiles(files) {
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                
                // Check file size (max 10MB)
                if (file.size > 10 * 1024 * 1024) {
                    alert(`File "${file.name}" exceeds the 10MB size limit.`);
                    continue;
                }
                
                // Add file to array
                uploadedFiles.push(file);
                
                // Create file item element
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';
                fileItem.innerHTML = `
                    <i class="fas fa-file-pdf"></i>
                    <div class="file-info">
                        <div class="file-name">${file.name}</div>
                        <div class="file-size">${formatFileSize(file.size)}</div>
                    </div>
                    <button class="remove-file" data-index="${uploadedFiles.length - 1}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                fileList.appendChild(fileItem);
                
                // Add remove functionality
                const removeBtn = fileItem.querySelector('.remove-file');
                removeBtn.addEventListener('click', removeFile);
            }
            
            // Reset file input
            fileInput.value = '';
        }
        
        // Format file size
        function formatFileSize(bytes) {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }
        
        // Remove file
        function removeFile(e) {
            const index = parseInt(e.currentTarget.getAttribute('data-index'));
            uploadedFiles.splice(index, 1);
            
            // Update UI
            fileList.innerHTML = '';
            uploadedFiles.forEach((file, newIndex) => {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';
                fileItem.innerHTML = `
                    <i class="fas fa-file-pdf"></i>
                    <div class="file-info">
                        <div class="file-name">${file.name}</div>
                        <div class="file-size">${formatFileSize(file.size)}</div>
                    </div>
                    <button class="remove-file" data-index="${newIndex}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                fileList.appendChild(fileItem);
                
                // Re-add event listener
                const removeBtn = fileItem.querySelector('.remove-file');
                removeBtn.addEventListener('click', removeFile);
            });
        }
        
        // Handle form submission
        function handleSubmit() {
            // Get selected status
            let selectedStatus = 'in-progress';
            statusRadios.forEach(radio => {
                if (radio.checked) {
                    selectedStatus = radio.value;
                }
            });
            
            // Get remarks
            const remarks = document.getElementById('remarks').value;
            
            // Get resolution date
            const resolutionDate = document.getElementById('resolution-date').value;
            
            // Validate form
            if (!remarks.trim()) {
                alert('Please add remarks before updating the complaint.');
                return;
            }
            
            if (selectedStatus === 'resolved' || selectedStatus === 'closed') {
                if (!resolutionDate) {
                    alert('Please select a resolution date for resolved/closed complaints.');
                    return;
                }
                
                if (uploadedFiles.length === 0) {
                    if (!confirm('No proof of resolution files uploaded. Continue without attachments?')) {
                        return;
                    }
                }
            }
            
            // Simulate form submission
            console.log('Complaint Update Details:');
            console.log('Status:', selectedStatus);
            console.log('Remarks:', remarks);
            console.log('Resolution Date:', resolutionDate);
            console.log('Files:', uploadedFiles);
            
            // Show success notification
            notification.classList.add('show');
            
            // Reset form after 3 seconds
            setTimeout(() => {
                notification.classList.remove('show');
                // In a real application, you would redirect or reset the form here
                // For demo, we'll just show an alert
                alert('Complaint successfully updated! In a real application, this would save to the database and potentially redirect to another page.');
            }, 3000);
        }
        
        // Handle cancel
        function handleCancel() {
            if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
                // Reset form
                document.getElementById('remarks').value = '';
                document.getElementById('resolution-date').value = '';
                uploadedFiles = [];
                fileList.innerHTML = '';
                
                // Reset status to original
                document.getElementById('status-in-progress').checked = true;
                
                // Show cancellation message
                alert('Complaint update cancelled. No changes were saved.');
            }
        }
        
        // Add some initial demo files
        window.addEventListener('DOMContentLoaded', () => {
            // Simulate some already uploaded files
            setTimeout(() => {
                const demoFiles = [
                    { name: 'Repair_Completion_Certificate.pdf', size: 2457612 },
                    { name: 'Customer_Feedback.jpg', size: 1843200 }
                ];
                
                demoFiles.forEach(file => {
                    const blob = new Blob([""], { type: "application/pdf" });
                    blob.name = file.name;
                    blob.size = file.size;
                    
                    uploadedFiles.push(blob);
                    
                    const fileItem = document.createElement('div');
                    fileItem.className = 'file-item';
                    fileItem.innerHTML = `
                        <i class="fas ${file.name.endsWith('.pdf') ? 'fa-file-pdf' : 'fa-file-image'}"></i>
                        <div class="file-info">
                            <div class="file-name">${file.name}</div>
                            <div class="file-size">${formatFileSize(file.size)}</div>
                        </div>
                        <button class="remove-file" data-index="${uploadedFiles.length - 1}">
                            <i class="fas fa-times"></i>
                        </button>
                    `;
                    
                    fileList.appendChild(fileItem);
                    
                    // Add remove functionality
                    const removeBtn = fileItem.querySelector('.remove-file');
                    removeBtn.addEventListener('click', removeFile);
                });
            }, 500);
        });