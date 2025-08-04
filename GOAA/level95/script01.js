
const students = [
    {
      firstName: "Giorgi",
      lastName: "Kiknavelidze",
      scores: [91, 94, 89]
    },
    {
      firstName: "Nino",
      lastName: "Gelashvili",
      scores: [85, 80, 78]
    },
    {
      firstName: "Luka",
      lastName: "Beridze",
      scores: [92, 95, 96]
    },
    {
      firstName: "Ana",
      lastName: "Gogoladze",
      scores: [88, 90, 91]
    },
    {
      firstName: "Saba",
      lastName: "Mchedlishvili",
      scores: [70, 65, 72]
    }
  ];
  

  function getAverage(scores) {
    const total = scores.reduce((sum, score) => sum + score, 0);
    return total / scores.length;
  }
  

  const topStudents = students.filter(student => getAverage(student.scores) >= 90);
  

  const topStudentNames = topStudents.map(student => student.firstName);
  

  console.log("90+ საშუალო ქულის მქონე სტუდენტები:", topStudents);
  console.log("მხოლოდ მათი სახელები:", topStudentNames);
  