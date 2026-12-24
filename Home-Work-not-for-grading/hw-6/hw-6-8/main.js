// Є масив coursesAndDurationArray.
// 1. Відсортувати його за спаданням за monthDuration.
// 2. Відфільтрувати, залишивши тільки курси з тривалістю понад 5 місяців.
// 3. За допомоги map перетворити кожен елемент на тип {id,title,monthDuration}.

// 8. Відсортувати курси за тривалістю навчання у порядку спадання,
// відфільтрувати курси, тривалість яких більша за 5 місяців,
// та створити новий масив з id, title і monthDuration

let coursesAndDurationArray = [
    {title: 'JavaScript Complex', monthDuration: 5},
    {title: 'Java Complex', monthDuration: 6},
    {title: 'Python Complex', monthDuration: 6},
    {title: 'QA Complex', monthDuration: 4},
    {title: 'FullStack', monthDuration: 7},
    {title: 'Frontend', monthDuration: 4}
];

let filteredCourses = coursesAndDurationArray
    .sort((a, b) => b.monthDuration - a.monthDuration)
    .filter(course => course.monthDuration > 5)
    .map((course, index) => ({
        id: index + 1,
        title: course.title,
        monthDuration: course.monthDuration
    }));

console.log(filteredCourses);