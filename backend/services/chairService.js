exports.startChair = (chair_id, minutes) => {

  console.log(`START ${chair_id} for ${minutes} min`);

  setTimeout(() => {
    console.log(`STOP ${chair_id}`);
  }, minutes * 60 * 1000);

};