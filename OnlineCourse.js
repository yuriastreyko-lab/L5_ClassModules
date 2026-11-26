
import { Course } from "./Course.js";

export class OnlineCourse extends Course {
    #platform;

    constructor(name, duration, isActive, platform) {
        super(name, duration, isActive);
        this.#platform = platform;
    }

    get platform() {
        return this.#platform;
    }

    set platform(value) {
        this.#platform = value;
    }

    show() {
        console.log("=== Онлайн-курс ===");
        console.log("Название:", this.name);
        console.log("Продолжительность:", this.duration);
        console.log("Активен:", this.isActive);
        console.log("Платформа:", this.#platform);
    }

    delete() {
        super.delete();
        this.#platform = null;

        console.log("Онлайн-курс удален");
    }

    copy() {
        return this;
    }

    static clone(course) {
        return new OnlineCourse(
            course.name,
            course.duration,
            course.isActive,
            course.platform
        );
    }
}
