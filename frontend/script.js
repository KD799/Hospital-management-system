// Hospital Management System - Frontend JavaScript

const API_BASE = 'http://localhost:5000/api';

// ==================== Tab Navigation ====================
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all buttons and contents
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    // Add active class to clicked button and corresponding content
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// ==================== Modal Functions ====================
function showForm(type) {
  const modal = document.getElementById(`${type}Form`);
  modal.classList.add('show');
  
  // Reset form
  const form = document.getElementById(`${type}FormData`);
  form.reset();
  
  // Clear hidden ID field
  const idField = document.getElementById(`${type}Id`);
  if (idField) idField.value = '';
  
  // Update title
  const title = document.getElementById(`${type}FormTitle`);
  if (title) title.textContent = type === 'appointment' ? 'Book New Appointment' : `Add New ${type.charAt(0).toUpperCase() + type.slice(1)}`;
  
  // Load patients and doctors for appointment form
  if (type === 'appointment') {
    loadPatientsForAppointment();
    loadDoctorsForAppointment();
  }
}

function closeForm(type) {
  const modal = document.getElementById(`${type}Form`);
  modal.classList.remove('show');
}

// Close modal when clicking outside
window.onclick = function(event) {
  if (event.target.classList.contains('modal')) {
    event.target.classList.remove('show');
  }
};

// ==================== Patient Functions ====================
async function loadPatients() {
  try {
    const response = await fetch(`${API_BASE}/patients`);
    const patients = await response.json();
    
    const tbody = document.getElementById('patientsTableBody');
    tbody.innerHTML = '';
    
    if (patients.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No patients found. Add your first patient!</td></tr>';
      return;
    }
    
    patients.forEach(patient => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${patient.name}</td>
        <td>${patient.age}</td>
        <td>${patient.gender}</td>
        <td>${patient.phone}</td>
        <td>${patient.address}</td>
        <td>
          <div class="action-buttons">
            <button class="btn btn-warning btn-sm" onclick="editPatient('${patient._id}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deletePatient('${patient._id}')">Delete</button>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (error) {
    console.error('Error loading patients:', error);
    showError('Failed to load patients');
  }
}

async function editPatient(id) {
  try {
    const response = await fetch(`${API_BASE}/patients/${id}`);
    const patient = await response.json();
    
    document.getElementById('patientId').value = patient._id;
    document.getElementById('patientName').value = patient.name;
    document.getElementById('patientAge').value = patient.age;
    document.getElementById('patientGender').value = patient.gender;
    document.getElementById('patientPhone').value = patient.phone;
    document.getElementById('patientAddress').value = patient.address;
    
    document.getElementById('patientFormTitle').textContent = 'Edit Patient';
    document.getElementById('patientForm').classList.add('show');
  } catch (error) {
    console.error('Error loading patient:', error);
    showError('Failed to load patient details');
  }
}

async function deletePatient(id) {
  if (!confirm('Are you sure you want to delete this patient?')) return;
  
  try {
    const response = await fetch(`${API_BASE}/patients/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      showSuccess('Patient deleted successfully');
      loadPatients();
    } else {
      showError('Failed to delete patient');
    }
  } catch (error) {
    console.error('Error deleting patient:', error);
    showError('Failed to delete patient');
  }
}

// Handle patient form submission
document.getElementById('patientFormData').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  alert('Form submitted! Processing...');
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Saving...';
  submitBtn.disabled = true;
  
  const id = document.getElementById('patientId').value;
  const patientData = {
    name: document.getElementById('patientName').value,
    age: parseInt(document.getElementById('patientAge').value),
    gender: document.getElementById('patientGender').value,
    phone: document.getElementById('patientPhone').value,
    address: document.getElementById('patientAddress').value
  };
  
  alert('Sending data: ' + JSON.stringify(patientData));
  
  try {
    const url = id ? `${API_BASE}/patients/${id}` : `${API_BASE}/patients`;
    const method = id ? 'PUT' : 'POST';
    
    console.log('Sending request to:', url, 'with method:', method);
    console.log('Data:', patientData);
    
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patientData)
    });
    
    const result = await response.json();
    console.log('Response:', result);
    
    if (response.ok) {
      alert(id ? '✅ Patient updated successfully' : '✅ Patient added successfully');
      closeForm('patient');
      loadPatients();
    } else {
      alert('❌ Error: ' + (result.message || 'Failed to save patient'));
    }
  } catch (error) {
    console.error('Error saving patient:', error);
    alert('❌ Error: ' + error.message);
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// ==================== Doctor Functions ====================
async function loadDoctors() {
  try {
    const response = await fetch(`${API_BASE}/doctors`);
    const doctors = await response.json();
    
    const tbody = document.getElementById('doctorsTableBody');
    tbody.innerHTML = '';
    
    if (doctors.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-state">No doctors found. Add your first doctor!</td></tr>';
      return;
    }
    
    doctors.forEach(doctor => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${doctor.name}</td>
        <td>${doctor.specialization}</td>
        <td>${doctor.phone}</td>
        <td>
          <div class="action-buttons">
            <button class="btn btn-warning btn-sm" onclick="editDoctor('${doctor._id}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteDoctor('${doctor._id}')">Delete</button>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (error) {
    console.error('Error loading doctors:', error);
    showError('Failed to load doctors');
  }
}

async function editDoctor(id) {
  try {
    const response = await fetch(`${API_BASE}/doctors/${id}`);
    const doctor = await response.json();
    
    document.getElementById('doctorId').value = doctor._id;
    document.getElementById('doctorName').value = doctor.name;
    document.getElementById('doctorSpecialization').value = doctor.specialization;
    document.getElementById('doctorPhone').value = doctor.phone;
    
    document.getElementById('doctorFormTitle').textContent = 'Edit Doctor';
    document.getElementById('doctorForm').classList.add('show');
  } catch (error) {
    console.error('Error loading doctor:', error);
    showError('Failed to load doctor details');
  }
}

async function deleteDoctor(id) {
  if (!confirm('Are you sure you want to delete this doctor?')) return;
  
  try {
    const response = await fetch(`${API_BASE}/doctors/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      showSuccess('Doctor deleted successfully');
      loadDoctors();
    } else {
      showError('Failed to delete doctor');
    }
  } catch (error) {
    console.error('Error deleting doctor:', error);
    showError('Failed to delete doctor');
  }
}

// Handle doctor form submission
document.getElementById('doctorFormData').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  alert('Doctor form submitted! Processing...');
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Saving...';
  submitBtn.disabled = true;
  
  const id = document.getElementById('doctorId').value;
  const doctorData = {
    name: document.getElementById('doctorName').value,
    specialization: document.getElementById('doctorSpecialization').value,
    phone: document.getElementById('doctorPhone').value
  };
  
  alert('Sending data: ' + JSON.stringify(doctorData));
  
  try {
    const url = id ? `${API_BASE}/doctors/${id}` : `${API_BASE}/doctors`;
    const method = id ? 'PUT' : 'POST';
    
    console.log('Sending request to:', url, 'with method:', method);
    console.log('Data:', doctorData);
    
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doctorData)
    });
    
    const result = await response.json();
    console.log('Response:', result);
    
    if (response.ok) {
      alert(id ? '✅ Doctor updated successfully' : '✅ Doctor added successfully');
      closeForm('doctor');
      loadDoctors();
    } else {
      alert('❌ Error: ' + (result.message || 'Failed to save doctor'));
    }
  } catch (error) {
    console.error('Error saving doctor:', error);
    alert('❌ Error: ' + error.message);
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// ==================== Appointment Functions ====================
async function loadPatientsForAppointment() {
  try {
    const response = await fetch(`${API_BASE}/patients`);
    const patients = await response.json();
    
    const select = document.getElementById('appointmentPatient');
    select.innerHTML = '<option value="">Select Patient</option>';
    
    patients.forEach(patient => {
      const option = document.createElement('option');
      option.value = patient._id;
      option.textContent = patient.name;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Error loading patients:', error);
  }
}

async function loadDoctorsForAppointment() {
  try {
    const response = await fetch(`${API_BASE}/doctors`);
    const doctors = await response.json();
    
    const select = document.getElementById('appointmentDoctor');
    select.innerHTML = '<option value="">Select Doctor</option>';
    
    doctors.forEach(doctor => {
      const option = document.createElement('option');
      option.value = doctor._id;
      option.textContent = `${doctor.name} - ${doctor.specialization}`;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Error loading doctors:', error);
  }
}

async function loadAppointments() {
  try {
    const response = await fetch(`${API_BASE}/appointments`);
    const appointments = await response.json();
    
    const tbody = document.getElementById('appointmentsTableBody');
    tbody.innerHTML = '';
    
    if (appointments.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No appointments found. Book your first appointment!</td></tr>';
      return;
    }
    
    appointments.forEach(appointment => {
      const date = new Date(appointment.date).toLocaleDateString();
      const statusClass = `status-${appointment.status.toLowerCase()}`;
      
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${appointment.patientId?.name || 'Unknown'}</td>
        <td>${appointment.doctorId?.name || 'Unknown'}</td>
        <td>${date}</td>
        <td>${appointment.time}</td>
        <td><span class="status-badge ${statusClass}">${appointment.status}</span></td>
        <td>
          <div class="action-buttons">
            <button class="btn btn-warning btn-sm" onclick="editAppointment('${appointment._id}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteAppointment('${appointment._id}')">Delete</button>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (error) {
    console.error('Error loading appointments:', error);
    showError('Failed to load appointments');
  }
}

async function editAppointment(id) {
  try {
    const response = await fetch(`${API_BASE}/appointments/${id}`);
    const appointment = await response.json();
    
    await loadPatientsForAppointment();
    await loadDoctorsForAppointment();
    
    document.getElementById('appointmentId').value = appointment._id;
    document.getElementById('appointmentPatient').value = appointment.patientId?._id || appointment.patientId;
    document.getElementById('appointmentDoctor').value = appointment.doctorId?._id || appointment.doctorId;
    document.getElementById('appointmentDate').value = new Date(appointment.date).toISOString().split('T')[0];
    document.getElementById('appointmentTime').value = appointment.time;
    document.getElementById('appointmentStatus').value = appointment.status;
    
    document.getElementById('appointmentFormTitle').textContent = 'Edit Appointment';
    document.getElementById('appointmentForm').classList.add('show');
  } catch (error) {
    console.error('Error loading appointment:', error);
    showError('Failed to load appointment details');
  }
}

async function deleteAppointment(id) {
  if (!confirm('Are you sure you want to delete this appointment?')) return;
  
  try {
    const response = await fetch(`${API_BASE}/appointments/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      showSuccess('Appointment deleted successfully');
      loadAppointments();
    } else {
      showError('Failed to delete appointment');
    }
  } catch (error) {
    console.error('Error deleting appointment:', error);
    showError('Failed to delete appointment');
  }
}

// Handle appointment form submission
document.getElementById('appointmentFormData').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const id = document.getElementById('appointmentId').value;
  const appointmentData = {
    patientId: document.getElementById('appointmentPatient').value,
    doctorId: document.getElementById('appointmentDoctor').value,
    date: new Date(document.getElementById('appointmentDate').value),
    time: document.getElementById('appointmentTime').value,
    status: document.getElementById('appointmentStatus').value
  };
  
  try {
    const url = id ? `${API_BASE}/appointments/${id}` : `${API_BASE}/appointments`;
    const method = id ? 'PUT' : 'POST';
    
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(appointmentData)
    });
    
    if (response.ok) {
      showSuccess(id ? 'Appointment updated successfully' : 'Appointment booked successfully');
      closeForm('appointment');
      loadAppointments();
    } else {
      showError('Failed to save appointment');
    }
  } catch (error) {
    console.error('Error saving appointment:', error);
    showError('Failed to save appointment');
  }
});

// ==================== Utility Functions ====================
function showSuccess(message) {
  // Simple alert for now - can be enhanced with toast notifications
  alert('✅ ' + message);
}

function showError(message) {
  alert('❌ ' + message);
}

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
  loadPatients();
  loadDoctors();
  loadAppointments();
});