// Picks one of the six demo portraits for a doctor

export function doctorPhoto(id) {
  // add up the letter codes of the doctor's id
  let total = 0;
  for (let i = 0; i < id.length; i++) {
    total = total + id.charCodeAt(i);
  }
  // "% 6" gives 0 to 5, so the same doctor always gets the same picture
  return "/doctors/doctor-" + ((total % 6) + 1) + ".svg";
}
