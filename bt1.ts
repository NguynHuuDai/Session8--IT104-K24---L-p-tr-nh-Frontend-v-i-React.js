enum WeekDays {
  Monday = "Thứ Hai",
  Tuesday = "Thứ Ba",
  Wednesday = "Thứ Tư",
  Thursday = "Thứ Năm",
  Friday = "Thứ Sáu",
  Saturday = "Thứ Bảy",
  Sunday = "Chủ Nhật"
}

function printEnumValues<T extends Record<string, string | number>>(enumObj: T): void {
  Object.values(enumObj).forEach(value => {
    console.log(value);
  });
}

console.log("Các ngày trong tuần:");
printEnumValues(WeekDays);
