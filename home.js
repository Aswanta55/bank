 function clearFields() {
    document.getElementById('empId').value = '';
    document.getElementById('empName').value = '';
    document.getElementById('empAddress').value = '';
    document.getElementById('empDesignation').value = '';
    document.getElementById('empExperience').value = '';
    document.getElementById('empSalary').value = '';
  }

  function searchEmployee() {
    const searchId = document.getElementById('searchId').value.trim();
    if(!searchId) {
      alert('Enter an ID to search');
      return;
    }
    const emp = employees.find(e => e.id === searchId);
    if(emp) {
      alert(`Employee Found:\nName: ${emp.name}\nDesignation: ${emp.designation}`);
    } else {
      alert('Employee not found');
    }
  }
