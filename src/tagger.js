const moodMap = {
  twilight: 'planning',
  midnight: 'reflection',
  morning: 'outlook',
  sprint: 'execution'
};

function tagForMood(mood) {
  if (!mood) {
    return 'draft';
  }
  return moodMap[mood.toLowerCase()] || mood;
}

module.exports = {
  tagForMood
};
