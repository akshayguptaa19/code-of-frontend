import("./dynamicmath.js").then((dynamicmath) =>{
    console.log(dynamicmath.add(2,3));
});


// Dynamic module use modern async/await;
async function run() {
    try{
        const module = await import("./dynamicmath.js");
        let result = module.add(8,3);
        console.log(result);
    } catch(error){
        console.error("Error loading module: ",error);
    }
}
run();

// Design a student management system where you use a namespace import to access functions like getStudentName() getStudentMarks()
// and  calculateResult(), and implement a dynamic import (import()) with async / wait and error handling through a loadStudentModule()
// func to  load the module only when student details are requested. 


export function getStudentName(id) {
    // Simulate fetching student name from a database
    const students = {
        1: "Alice",
        2: "Bob",
        3: "Charlie"
    };
    return students[id] || "Unknown Student";
}

export function getStudentMarks(id) {
    // Simulate fetching student marks from a database
    const marks = {
        1: 85,
        2: 92,
        3: 78
    };
    return marks[id] || "No Marks Available";
}

export function calculateResult(id) {
    const marks = getStudentMarks(id);
    if (typeof marks === "number") {
        return marks >= 50 ? "Pass" : "Fail";
    }
    return "Result Not Available";
}

async function loadStudentModule(studentId) {
    try {
        const studentModule = await import("./studentModule.js");
        return studentModule;
    } catch (error) {
        console.error("Error loading student module: ", error);
        throw error;
    }
}

async function displayStudentDetails(studentId) {
    try {
        const studentModule = await loadStudentModule(studentId);
        console.log("Student Name:", studentModule.getStudentName(studentId));
        console.log("Student Marks:", studentModule.getStudentMarks(studentId));
        console.log("Result:", studentModule.calculateResult(studentId));
    } catch (error) {
        console.error("Error displaying student details: ", error);
    }
}

//use default import in export file also
export default {
    getStudentName,
    getStudentMarks,
    calculateResult
};

// Call the function to display student details
displayStudentDetails(1);   
