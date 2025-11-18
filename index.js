function calculateDays(targetDate) {
  const target = new Date(targetDate);
  const today = new Date();

  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);

  const diffTime = target - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

function daysUntil(targetDate, eventName = "the date") {
  try {
    const days = calculateDays(targetDate);
    const target = new Date(targetDate);

    if (isNaN(target.getTime())) {
      return "Invalid date provided";
    }

    if (days === 0) {
      return `🎉 ${eventName} is TODAY!`;
    }

    if (days > 0) {
      if (days === 1) {
        return `⏰ ${eventName} is TOMORROW!`;
      }
      if (days <= 7) {
        return `📅 ${days} days until ${eventName}`;
      }
      if (days <= 30) {
        const weeks = Math.floor(days / 7);
        const remainingDays = days % 7;
        if (remainingDays === 0) {
          return `📅 ${weeks} ${
            weeks === 1 ? "week" : "weeks"
          } until ${eventName}`;
        }
        return `📅 ${weeks} ${
          weeks === 1 ? "week" : "weeks"
        } and ${remainingDays} ${
          remainingDays === 1 ? "day" : "days"
        } until ${eventName}`;
      }
      if (days <= 365) {
        const months = Math.floor(days / 30);
        return `📅 About ${months} ${
          months === 1 ? "month" : "months"
        } until ${eventName}`;
      }
      const years = Math.floor(days / 365);
      return `📅 About ${years} ${
        years === 1 ? "year" : "years"
      } until ${eventName}`;
    }

    const absDays = Math.abs(days);
    if (absDays === 1) {
      return `⏮️ ${eventName} was YESTERDAY`;
    }
    if (absDays <= 7) {
      return `⏮️ ${eventName} was ${absDays} days ago`;
    }
    if (absDays <= 30) {
      const weeks = Math.floor(absDays / 7);
      return `⏮️ ${eventName} was ${weeks} ${
        weeks === 1 ? "week" : "weeks"
      } ago`;
    }
    if (absDays <= 365) {
      const months = Math.floor(absDays / 30);
      return `⏮️ ${eventName} was about ${months} ${
        months === 1 ? "month" : "months"
      } ago`;
    }
    const years = Math.floor(absDays / 365);
    return `⏮️ ${eventName} was about ${years} ${
      years === 1 ? "year" : "years"
    } ago`;
  } catch (error) {
    return "Error calculating date";
  }
}

function getCountdown(targetDate) {
  const days = calculateDays(targetDate);
  const target = new Date(targetDate);

  const weeks = Math.floor(Math.abs(days) / 7);
  const months = Math.floor(Math.abs(days) / 30);
  const years = Math.floor(Math.abs(days) / 365);

  return {
    days,
    isPast: days < 0,
    isFuture: days > 0,
    isToday: days === 0,
    weeks,
    months,
    years,
    targetDate: target.toDateString(),
  };
}

function calculateAge(birthDate) {
  const birth = new Date(birthDate);
  const today = new Date();

  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return age;
}

function nextBirthday(birthDate) {
  const birth = new Date(birthDate);
  const today = new Date();

  const currentAge = calculateAge(birthDate);
  const nextAge = currentAge + 1;

  const nextBday = new Date(
    today.getFullYear(),
    birth.getMonth(),
    birth.getDate()
  );

  if (nextBday < today) {
    nextBday.setFullYear(today.getFullYear() + 1);
  }

  const message = daysUntil(nextBday, `your ${nextAge}th birthday`);
  return message;
}

module.exports = {
  daysUntil,
  calculateDays,
  getCountdown,
  calculateAge,
  nextBirthday,
};
