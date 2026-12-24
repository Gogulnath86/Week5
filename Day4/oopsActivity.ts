class student{
    studentName:string;
    course:string;
constructor(stuName:string,courseName:string)
{
    this.studentName = stuName;
    this.course = courseName;
}
displayDetails()
{
    console.log("The Student Name is",this.studentName);
    console.log("The course Name is ", this.course);   
}
}
const stu1 = new student("Hari","Playwright with typescript");
stu1.displayDetails();
const stu2 = new student("Ram","Selenium with Java");
stu2.displayDetails();
