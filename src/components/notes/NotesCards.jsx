import Card from "../utils/Card";

export default function LearnCards() {
  const courses = [
    { title: "HTML", description: "Learn the basics of HTML.", btnTxt: "Download" },
    { title: "CSS", description: "Style websites using CSS.", btnTxt: "Download" },
    { title: "JavaScript", description: "Add interactivity with JS.", btnTxt: "Download" },
    { title: "React", description: "Learn frontend Framework.", btnTxt: "Download" },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {courses.map((course) => (
        <Card key={course.title} {...course} />
      ))}
    </div>
  );
}