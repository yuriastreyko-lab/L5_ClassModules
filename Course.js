
export class Course {
    #name;
    #duration;
    #isActive;

    constructor(name, duration, isActive) {
        this.#name = name;
        this.#duration = duration;
        this.#isActive = isActive;
    }

    get name() {
        return this.#name;
    }

    get duration() {
        return this.#duration;
    }

    get isActive() {
        return this.#isActive;
    }

    set name(value) {
        this.#name = value;
    }

    set duration(value) {
        this.#duration = value;
    }

    set isActive(value) {
        this.#isActive = value;
    }

    show() {
        console.log("Название курса:", this.#name);
        console.log("Продолжительность:", this.#duration);
        console.log("Активен:", this.#isActive);
    }

    delete() {
        this.#name = null;
        this.#duration = null;
        this.#isActive = null;

        console.log("Курс удален");
    }

    copy() {
        return this;
    }

    #completeCourse() {
        this.#isActive = false;
    }

    static clone(course) {
        return new Course(
            course.name,
            course.duration,
            course.isActive
        );
    }
}
