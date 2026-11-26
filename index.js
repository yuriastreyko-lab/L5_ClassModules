
import { OnlineCourse } from "./OnlineCourse.js";

const courses = [
    new OnlineCourse(
        "JavaScript для начинающих",
        30,
        true,
        "Stepik"
    ),

    new OnlineCourse(
        "Веб-разработка",
        60,
        true,
        "Udemy"
    )
];

courses.forEach(course => {
    course.show();
});

courses[0].duration = 35;
console.log("Новая продолжительность:", courses[0].duration);

const reference = courses[0].copy();
console.log("Одна ссылка:", reference === courses[0]);

const clonedCourse = OnlineCourse.clone(courses[0]);
console.log("Новый объект:", clonedCourse === courses[0]);
