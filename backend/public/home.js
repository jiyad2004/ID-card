const nameInput = document.getElementById("name");
const classInput = document.getElementById("class");
const rollInput = document.getElementById("rollno");
const phoneInput = document.getElementById("phone");
const photo = document.getElementById("photo");

const editBtn = document.getElementById("editBtn");
const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");

let studentId = "";

                                                                                // Load student data
async function loadStudent() {
    try {
        const response = await fetch("http://localhost:3000/students");

        const students = await response.json();

        if (students.length > 0) {

            const student = students[0];

            studentId = student._id;

            nameInput.value = student.name;
            classInput.value = student.class;
            rollInput.value = student.rollno;
            phoneInput.value = student.phone;

            if (student.photo) {
                photo.src = student.photo;
            }
        }

    } catch (error) {
        console.log(error);
    }
}

loadStudent();


// Enable Editing
editBtn.addEventListener("click", () => {

    nameInput.disabled = false;
    classInput.disabled = false;
    rollInput.disabled = false;
    phoneInput.disabled = false;

});


                                                                     // Save Updated Student
saveBtn.addEventListener("click", async () => {

    const student = {
    name: nameInput.value,
    class: classInput.value,
    rollno: rollInput.value,
    phone: phoneInput.value,
    photo: photo.src
};
    try {

        const response = await fetch(`http://localhost:3000/students/${studentId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });

        const result = await response.json();

        alert(result.message);

        nameInput.disabled = true;
        classInput.disabled = true;
        rollInput.disabled = true;
        phoneInput.disabled = true;

    } catch (error) {

        console.log(error);

    }

});


                                                                             // Delete Student
deleteBtn.addEventListener("click", async () => {

    const ok = confirm("Delete this student?");

    if (!ok) return;

    try {

        const response = await fetch(`http://localhost:3000/students/${studentId}`, {

            method: "DELETE"

        });

        const result = await response.json();

        alert(result.message);

        location.reload();

    } catch (error) {

        console.log(error);

    }

});