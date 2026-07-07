const form = document.getElementById("studentForm");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const file = document.getElementById("photo").files[0];

    let photo = "";

    // Convert image to Base64
    if (file) {
        photo = await convertBase64(file);
    }

    const student = {
        name: document.getElementById("name").value,
        class: document.getElementById("class").value,
        rollno: document.getElementById("rollno").value,
        phone: document.getElementById("phone").value,
        photo: photo
    };

    try {

        const response = await fetch("http://localhost:3000/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        alert(result.message);

        window.location.href = "home.html";

    } catch (err) {

        console.log(err);
        alert("Unable to save student.");

    }

});


// Convert Image to Base64
function convertBase64(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.readAsDataURL(file);

        reader.onload = () => {
            resolve(reader.result);
        };

        reader.onerror = (error) => {
            reject(error);
        };

    });

}