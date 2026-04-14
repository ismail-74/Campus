export const getLetterGrade = (score:number):string=>{
  if(score >= 95) return 'A+'
  if (score >= 90) return 'A'
  if (score >= 87) return 'A-'
  if (score >= 83) return 'B+'
  if (score >= 80) return 'B'
  if (score >= 75) return 'B-'
  if (score >= 70) return 'C+'
  if (score >= 65) return 'C'
  if (score >= 60) return 'C-'
  return 'F'
}

export const getGPAPoitns = (score:number):number =>{
  if (score >= 95) return 4.0
  if (score >= 90) return 4.0
  if (score >= 87) return 3.7
  if (score >= 83) return 3.3
  if (score >= 80) return 3.0
  if (score >= 75) return 2.7
  if (score >= 70) return 2.3
  if (score >= 65) return 2.0
  if (score >= 60) return 1.7
  return 0.0
}

export const getGradeColor = (letter:string):string =>{
  if (letter.startsWith('A')) return 'text-green-600 bg-green-50'
  if (letter.startsWith('B')) return 'text-blue-600 bg-blue-50'
  if (letter.startsWith('C')) return 'text-yellow-600 bg-yellow-50'
  return 'text-red-600 bg-red-50'
}

export const getAttendanceColor = (rate: number): string => {
  if (rate >= 90) return 'text-green-600'
  if (rate >= 75) return 'text-blue-600'
  if (rate >= 60) return 'text-yellow-600'
  return 'text-red-600'
}

export const calculateCurrentGrade = (
  midterm: number,
  assisments:number,
  project:number,
  final?:number
):number =>{
  if (final !== undefined){
    return (midterm*0.3) +(assisments*0.2) + (project*0.25)+ (final*0.25)
  }
  return ((midterm * 0.3) + (assisments * 0.2) + (project * 0.25)) / 0.75
}


export const getProgressColor = (percent: number): string => {
  if (percent >= 90) return 'bg-green-500'
  if (percent >= 70) return 'bg-blue-500'
  if (percent >= 50) return 'bg-yellow-500'
  return 'bg-red-500'
}



