import { RegisteredCourse } from "~/domain/course";
import { SpecialDay } from "~/domain/day";
import { Module, modules } from "~/domain/module";
import { getDisplayTimetable } from "../presenters/timetable";

const createCourse = (
  id: string,
  day: SpecialDay,
  courseModules: Module[]
): RegisteredCourse => ({
  id,
  year: 2026,
  name: id,
  instructors: [],
  credit: 1,
  methods: [],
  schedules: courseModules.map((module) => ({ module, day })),
  rooms: [],
  memo: "",
  attendance: 0,
  absence: 0,
  late: 0,
  tagIds: [],
});

const getSpecialCourseIds = (courses: RegisteredCourse[], day: SpecialDay) =>
  getDisplayTimetable(
    courses,
    [],
    modules,
    ["Mon"],
    ["Intensive", "AnyTime"],
    ["1"]
  ).special[day as "Intensive" | "AnyTime"].map(({ id }) => id);

describe(`${getDisplayTimetable.name} - special`, () => {
  it("開講モジュールの順に並ぶ", () => {
    const courses = [
      createCourse("秋A", "Intensive", ["FallA"]),
      createCourse("春休", "Intensive", ["SpringVacation"]),
      createCourse("夏休", "Intensive", ["SummerVacation"]),
      createCourse("春B", "Intensive", ["SpringB"]),
    ];
    expect(getSpecialCourseIds(courses, "Intensive")).toEqual([
      "春B",
      "夏休",
      "秋A",
      "春休",
    ]);
  });

  it("開始モジュールが同じ場合は終了モジュールの順に並ぶ", () => {
    const courses = [
      createCourse("春ABC", "AnyTime", ["SpringC", "SpringA", "SpringB"]),
      createCourse("春B", "AnyTime", ["SpringB"]),
      createCourse("春A", "AnyTime", ["SpringA"]),
    ];
    expect(getSpecialCourseIds(courses, "AnyTime")).toEqual([
      "春A",
      "春ABC",
      "春B",
    ]);
  });

  it("他の特殊曜日のモジュールは順序に影響しない", () => {
    const course = createCourse("秋C", "Intensive", ["FallC"]);
    course.schedules.push({ module: "SpringA", day: "AnyTime" });
    const courses = [course, createCourse("秋A", "Intensive", ["FallA"])];
    expect(getSpecialCourseIds(courses, "Intensive")).toEqual(["秋A", "秋C"]);
  });
});
