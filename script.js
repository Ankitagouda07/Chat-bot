const data = {
yrc: `
YOUTH RED CROSS (YRC)

Established: 1920  
Volunteers: 130  
Coordinator: Mr. P. Srinivasa  
Student Coordinators: R. Vardhini, N. Trishya  

Objectives:
• Humanity & peace  
• Leadership  
• Health awareness  
• Disaster service  

Activities:
• Blood donation  
• Health camps  
• Cleanliness drives  
• AIDS & Anti-drug awareness  

Camps:
• Keshavaram Camp  
• North Camp  
• One Day Outreach  

Enrollment:
Google Form + Interview
`,

scouts: `
BHARAT SCOUTS & GUIDES

Motto: SERVICE  

Founded: 1914  
Faculty Coordinators:
• Mrs. Y. Vijayalaxmi  
• Dr. Chandan Babu  

Selection:
• Physical Test  
• Interview  
• Group Discussion  

Members: 120  

Focus:
Leadership, discipline, patriotism
`,

ncc: `
NATIONAL CADET CORPS (NCC)

Established: 2012  
Cadets: 160  

Aims:
• Discipline  
• Leadership  
• National service  

Training:
• Drill & parade  
• Weapon training  
• Physical fitness  

Camps:
• Republic Day Camp  
• Thal Sainik Camp  
• Mountaineering  
• Youth Exchange Program  
`,

enroll: `
ENROLLMENT PROCESS

YRC:
• Google Form
• Interview

Scouts:
• Physical Test
• Interview

NCC:
• Physical Test
• Written Exam
• Interview
`,

camps: `
MAJOR ACTIVITIES

• Blood Donation Camps  
• Health Awareness  
• Disaster Relief  
• Village Outreach  
• Cleanliness Drives  
• National Camps  
`
};

function show(key) {
    const chatbox = document.getElementById("chatbox");
    chatbox.innerHTML += `<p><b>Bot:</b><br>${data[key].replace(/\n/g,"<br>")}</p>`;
    chatbox.scrollTop = chatbox.scrollHeight;
}
