import Card from "../utils/Card";

export default function LearnCards() {
  const courses = [
    { title: "HTML", description: "Learn the basics of HTML.", btnTxt: "Learn" },
    { title: "CSS", description: "Style websites using CSS.", btnTxt: "Learn" },
    { title: "JavaScript", description: "Add interactivity with JS.", btnTxt: "Learn" },
    { title: "React", description: "Learn frontend Framework.", btnTxt: "Learn" },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {courses.map((course) => (
        <Card key={course.title} {...course} />
      ))}
    </div>
  );
}

