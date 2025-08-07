import React from "react";

const studentData = [
  { id: 1, name: "Alice", subject: "Math", grade: "A" },
  { id: 2, name: "Bob", subject: "Science", grade: "B" },
  { id: 3, name: "Charlie", subject: "History", grade: "A-" },
  { id: 4, name: "Diana", subject: "English", grade: "B+" },
  { id: 5, name: "Edward", subject: "Math", grade: "C" },
];

const TableHead = () => {
  return (
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Subject</th>
        <th>Grade</th>
      </tr>
    </thead>
  );
};

const TableBody = () => {
  return (
    <tbody>
      {studentData.map((student) => (
        <tr key={student.id}>
          <td>{student.id}</td>
          <td>{student.name}</td>
          <td>{student.subject}</td>
          <td className={getGradeClass(student.grade)}>{student.grade}</td>
        </tr>
      ))}
    </tbody>
  );
};

const Table = () => {
  return (
    <table className="table table-striped border mt-3">
      <TableHead />
      <TableBody />
    </table>
  );
};

const getGradeClass = (grade) => {
  const baseGrade = grade.charAt(0);

  switch (baseGrade) {
    case "A":
      return "text-success";
    case "B":
      return "text-warning";
    case "C":
      return "text-danger";
    default:
      return "";
  }
};

export default Table;
