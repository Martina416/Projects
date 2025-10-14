<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Employee Directory with Photos</title>
  <style>
    /* Reset and basic styling */
    * {
      box-sizing: border-box;
    }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #f4f6f8;
      margin: 0;
      padding: 20px;
      color: #333;
    }
    h1 {
      text-align: center;
      margin-bottom: 20px;
      color: #222;
    }

    /* Search input */
    .search-box {
      max-width: 400px;
      margin: 0 auto 30px auto;
      display: flex;
      justify-content: center;
    }
    .search-box input {
      width: 100%;
      padding: 12px 20px;
      font-size: 16px;
      border: 2px solid #ddd;
      border-radius: 30px;
      transition: border-color 0.3s ease;
      outline: none;
    }
    .search-box input:focus {
      border-color: #4a90e2;
      box-shadow: 0 0 5px rgba(74, 144, 226, 0.5);
    }

    /* Employee list container */
    .employee-list {
      max-width: 800px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }

    /* Employee card */
    .employee-card {
      background: white;
      border-radius: 8px;
      padding: 15px 20px;
      box-shadow: 0 3px 6px rgba(0,0,0,0.1);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      cursor: default;

      /* Flex layout for image + content */
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .employee-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0,0,0,0.15);
    }

    /* Employee photo */
    .employee-photo {
      width: 70px;
      height: 70px;
      border-radius: 12px;
      object-fit: cover;
      flex-shrink: 0;
      background: #ddd;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }

    .employee-info {
      flex: 1;
      min-width: 0; /* Prevent flex item from growing too wide */
    }

    .employee-name {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 5px;
      color: #222;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .employee-position {
      font-size: 14px;
      color: #666;
      margin-bottom: 10px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .employee-email a {
      color: #4a90e2;
      text-decoration: none;
      font-size: 14px;
      word-break: break-word;
    }
    .employee-email a:hover {
      text-decoration: underline;
    }

    /* Responsive */
    @media (max-width: 480px) {
      .employee-list {
        grid-template-columns: 1fr;
      }
      .employee-card {
        flex-direction: row;
        gap: 15px;
      }
      .employee-photo {
       
  width: 80px;        
  height: 80px;
  border-radius: 12px;
  object-fit: cover; 
  image-rendering: auto; 
  flex-shrink: 0;
  background: #ddd;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

      }
      .employee-name,
      .employee-position {
        white-space: normal;
      }  
  </style>
</head>
<body>
  <h1>Employee Directory with Photos</h1>
  <div class="search-box">
    <input type="text" id="searchInput" placeholder="Search employees by name or position..." />
  </div>
  <div class="employee-list" id="employeeList">
    <!-- Employee cards injected here -->
  </div>

  <script>
    // Sample employee data with photo URLs (using placeholder images)
    const employees = [
      { 
        name: 'Infant Martina', 
        position: 'Software Engineer', 
        email: 'martina040106@gmail.com',
        photo: 'tina3.jpg'
      },
      { 
        name: 'Lathika', 
        position: 'Product Manager', 
        email: 'lathikageetha19@gmail.com',
        photo: 'lathi.jpg'
      },
      { 
        name: 'Subashini', 
        position: 'UX Designer', 
        email: 'subastar2005@gmail.com',
        photo: 'suba.jpg'
      },
      { 
        name: 'Muthu Sujitha', 
        position: 'DevOps Engineer', 
        email: 'manojtpmr789@gmail.com',
        photo: 'suji.jpg'
      },
      { 
        name: 'Nathiya', 
        position: 'QA Specialist', 
        email: 'nathiyavellapandi@gmail.com',
        photo: 'nathiya.jpg'
      },
      { 
        name: 'Esai kaviya', 
        position: 'Data Analyst', 
        email: 'jeonsaux2005@gmail.com',
        photo: 'esai.jpg'
      },
      { 
        name: 'Anson Daniel', 
        position: 'Data Analyst', 
        email: 'danyboy@gmail.com',
        photo: 'ans.jpg'
        
      },
      { 
        name: 'Antony Subistan', 
        position: 'Junior Engineer', 
        email: 'subistan1@gmail.com',
        photo: 'subi.jpg'
      },
      { 
        name: 'Lavanya', 
        position: 'HR Manager', 
        email: 'pheonix29lv10.com',
        photo: 'lavanya.jpg'
        
      },
      { 
        name: 'Mari Surya', 
        position: 'Assistant Manager', 
        email: 'marisurya1912@gmail.com',
        photo: 'surya.jpg'
        
      },
      { 
        name: 'Asha Devi', 
        position: 'Data Engineer', 
        email: 'ashapandian33@gmail.com',
        photo: 'asha.jpg'
        
      },
      { 
        name: 'Anshi', 
        position: 'Python Devoloper', 
        email: 'anshi@gmail.com',
        photo: 'anshi.jpg'
        
      },
      { 
        name: 'Gayathiri', 
        position: 'System Engineer', 
        email: 'gayathriramesh2056@gmail.com',
        photo: 'gayu.jpg'
        
      },
      { 
        name: 'Siva Ranjani', 
        position: 'Software Engineer', 
        email: 'ranjani4120@gmail.com',
        photo: 'ranjani.jpg'
        
      },
       { 
        name: 'Dharshini', 
        position: 'Testor', 
        email: 'dhashini43@gmail.com',
        photo: 'dharshu.jpg'
        
      },
    
      { 
        name: 'Diviya', 
        position: 'Tester', 
        email: 'ssanthosh6317@gmail.com',
        photo: 'diviya.jpg'
        
      },
    { 
        name: 'Varun', 
        position: 'Angular developer', 
        email: 'rsvarunraj2009@gmail.com',
        photo: 'varun.jpg'
        
      },
      { 
        name: 'Sri asvitha', 
        position: 'Marketing Coordinator', 
        email: 'sriasvitha515@gmail.com',
        photo: 'asvi.jpg'
      }
    ];

    const employeeListEl = document.getElementById('employeeList');
    const searchInput = document.getElementById('searchInput');

    // Function to render employee cards
    function renderEmployees(list) {
      if (list.length === 0) {
        employeeListEl.innerHTML = '<p style="grid-column: 1 / -1; text-align:center; color:#777;">No employees found.</p>';
        return;
      }
      employeeListEl.innerHTML = list.map(emp => `
        <div class="employee-card">
          <img class="employee-photo" src="${emp.photo}" alt="Photo of ${emp.name}" loading="lazy" />
          <div class="employee-info">
            <div class="employee-name" title="${emp.name}">${emp.name}</div>
            <div class="employee-position" title="${emp.position}">${emp.position}</div>
            <div class="employee-email">
              <a href="mailto:${emp.email}" title="Email ${emp.name}">${emp.email}</a>
            </div>
          </div>
        </div>
      `).join('');
    }

    // Initial render
    renderEmployees(employees);

    // Search filter handler with debounce for better UX
    function debounce(fn, delay=300) {
      let timeout;
      return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn.apply(this, args), delay);
      };
    }

    const handleSearch = debounce(() => {
      const query = searchInput.value.toLowerCase().trim();
      const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(query) ||
        emp.position.toLowerCase().includes(query)
      );
      renderEmployees(filtered);
    }, 300);

    searchInput.addEventListener('input', handleSearch);
  </script>
</body>
</html>
