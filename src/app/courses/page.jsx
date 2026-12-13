import fs from "fs";
import path from "path";
import CoursesClient from "./CoursesClient";

export default function CoursesPage() {
  const data = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "public/data/courses.json"), "utf-8")
  );
  const categories = data.categories.map((category) => ({
    name: category.category_name,
    path: category.path,
  }));

  return <CoursesClient categories={categories} />;
}
