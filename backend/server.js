const http = require("http");
const fs = require("fs");
const path = require("path");

const { MongoClient, ObjectId } = require("mongodb");

                                                               // MongoDB URL
const url ="mongodb://127.0.0.1:27017";

                                                                // Database Name
const dbName = "studentdb";

let db;

                                                                // Connect MongoDB
MongoClient.connect(url)
.then(client => {

    console.log("MongoDB Connected");

    db = client.db(dbName);

})
.catch(err => {

    console.log(err);

});


                                                                   // Create Server
const server = http.createServer((req, res) => {

    let filePath;

    if (req.url === "/") {

        filePath = "./public/home.html";

    }

    else if (req.url === "/add.html") {

        filePath = "./public/add.html";

    }

    else if (req.url === "/style.css") {

        filePath = "./public/style.css";

    }

    else if (req.url === "/home.js") {

        filePath = "./public/home.js";

    }

    else if (req.url === "/add.js") {

        filePath = "./public/add.js";

    }

    else {

        filePath = "./public" + req.url;

    }

    const ext = path.extname(filePath);

    let contentType = "text/html";

    switch(ext){

        case ".css":
            contentType = "text/css";
            break;

        case ".js":
            contentType = "text/javascript";
            break;

        case ".png":
            contentType = "image/png";
            break;

        case ".jpg":
        case ".jpeg":
            contentType = "image/jpeg";
            break;

    }
   
                                                                          // GET ALL STUDENTS


if (req.method === "GET" && req.url === "/students") {

    db.collection("students").find().toArray()
    .then(data => {

        res.writeHead(200, {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        });

        res.end(JSON.stringify(data));

    })
    .catch(err => {

        res.writeHead(500);

        res.end(JSON.stringify(err));

    });

    return;
}



                                                                             // ADD NEW STUDENT


 if (req.method === "POST" && req.url === "/students") {

    let body = "";

    req.on("data", chunk => {

        body += chunk;

    });

    req.on("end", () => {

        const student = JSON.parse(body);

        db.collection("students").insertOne(student)

        .then(result => {

            res.writeHead(201, {

                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"

            });

            res.end(JSON.stringify({

                message: "Student Added Successfully"

            }));

        })

        .catch(err => {

            res.writeHead(500);

            res.end(JSON.stringify(err));

        });

    });

    return;

}



if (req.method === "POST" && req.url === "/students") {

    let body = "";

    req.on("data", chunk => {
        body += chunk;
    });

    req.on("end", async () => {

        try {

            console.log("Body:", body);

            const student = JSON.parse(body);

            console.log("Student:", student);

            const result = await db.collection("students").insertOne(student);

            console.log("Inserted:", result);

            res.writeHead(201, {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            });

            res.end(JSON.stringify({
                message: "Student Added Successfully"
            }));

        } catch (err) {

            console.log("Error:", err);

            res.writeHead(500, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: err.message
            }));

        }

    });

    return;
}
                                 
                                                                           // UPDATE STUDENT


if (req.method === "PUT" && req.url.startsWith("/students/")) {

    const id = req.url.split("/")[2];

    let body = "";

    req.on("data", chunk => {
        body += chunk;
    });

    req.on("end", () => {

        const student = JSON.parse(body);

        db.collection("students")
        .updateOne(
            { _id: new ObjectId(id) },
            {
                $set: {
                    name: student.name,
                    class: student.class,
                    rollno: student.rollno,
                    phone: student.phone,
                    photo: student.photo
                }
            }
        )
        .then(() => {

            res.writeHead(200, {
                "Content-Type":"application/json",
                "Access-Control-Allow-Origin":"*"
            });

            res.end(JSON.stringify({
                message:"Student Updated Successfully"
            }));

        })
        .catch(err => {

            res.writeHead(500);

            res.end(JSON.stringify(err));

        });

    });

    return;
}



                                                                                 // DELETE STUDENT


if (req.method === "DELETE" && req.url.startsWith("/students/")) {

    const id = req.url.split("/")[2];

    db.collection("students")
    .deleteOne({
        _id: new ObjectId(id)
    })

    .then(() => {

        res.writeHead(200,{
            "Content-Type":"application/json",
            "Access-Control-Allow-Origin":"*"
        });

        res.end(JSON.stringify({
            message:"Student Deleted Successfully"
        }));

    })

    .catch(err=>{

        res.writeHead(500);

        res.end(JSON.stringify(err));

    });

    return;

}

                             


    fs.readFile(filePath, (err, content)=>{

        if(err){

            res.writeHead(404);

            res.end("File Not Found");

        }

        else{

            res.writeHead(200,{
                "Content-Type":contentType
            });

            res.end(content);

        }

    });

});

                                                                                  // Server Port
server.listen(3000,()=>{

    console.log("Server Running");

    console.log("http://localhost:3000");

});









