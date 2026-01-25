import React, { useEffect, useRef } from 'react'
import './Coursework.css'

interface Course {
  code: string
  number: string
  title: string
  grade: string | null
  credit: number
  department: string
}

interface Semester {
  term: string
  year: number
  courses: Course[]
}

interface AcademicYear {
  fallYear: number
  springYear: number
  fall: Semester | null
  spring: Semester | null
}

const Coursework = () => {
  const sectionRef = useRef<HTMLElement>(null)

  // Semesters organized by academic year - validated from transcript
  const semesters: Semester[] = [
    // Junior Year (2025-2026) - Fall 2025 in progress
    {
      term: 'Fall',
      year: 2025,
      courses: [
        { code: 'CSCI', number: '1230', title: 'Computer Graphics', grade: null, credit: 1.00, department: 'CSCI' },
        { code: 'ENGN', number: '0510', title: 'Electricity and Magnetism', grade: null, credit: 1.00, department: 'ENGN' },
        { code: 'ENGN', number: '1570', title: 'Linear System Analysis', grade: null, credit: 1.00, department: 'ENGN' },
        { code: 'RELS', number: '0520', title: 'Tai Chi, Qigong, and Tradition', grade: null, credit: 1.00, department: 'RELS' },
      ]
    },
    // Sophomore Year (2024-2025)
    {
      term: 'Spring',
      year: 2025,
      courses: [
        { code: 'CLPS', number: '0702', title: 'Intro to Clinical Psych', grade: 'S', credit: 1.00, department: 'CLPS' },
        { code: 'CSCI', number: '1430', title: 'Computer Vision', grade: 'A', credit: 1.00, department: 'CSCI' },
        { code: 'ENGN', number: '0520', title: 'Electrical Circuits + Signals', grade: 'A', credit: 1.00, department: 'ENGN' },
        { code: 'MATH', number: '0200', title: 'Multivariable Calculus', grade: 'A', credit: 1.00, department: 'MATH' },
        { code: 'PHYS', number: '0220', title: 'Astronomy', grade: 'A', credit: 1.00, department: 'PHYS' },
      ]
    },
    {
      term: 'Fall',
      year: 2024,
      courses: [
        { code: 'CSCI', number: '0320', title: 'Intro to Software Engineering', grade: 'S*', credit: 1.00, department: 'CSCI' },
        { code: 'CSCI', number: '0330', title: 'Intro to Computer Systems', grade: 'A', credit: 1.00, department: 'CSCI' },
        { code: 'CSCI', number: '0410', title: 'Foundations of AI', grade: 'A', credit: 1.00, department: 'CSCI' },
        { code: 'VISA', number: '0120', title: 'Foundation Media', grade: 'S*', credit: 1.00, department: 'VISA' },
      ]
    },
    // Freshman Year (2023-2024)
    {
      term: 'Spring',
      year: 2024,
      courses: [
        { code: 'APMA', number: '0350', title: 'Applied ODEs', grade: 'A', credit: 1.00, department: 'APMA' },
        { code: 'CSCI', number: '0200', title: 'Prog Des: Data Structure & Alg', grade: 'A', credit: 1.00, department: 'CSCI' },
        { code: 'CSCI', number: '0220', title: 'Discrete Structrs/Probablty', grade: 'A', credit: 1.00, department: 'CSCI' },
        { code: 'ENGN', number: '0040', title: 'Dynamics and Vibrations', grade: 'A', credit: 1.00, department: 'ENGN' },
        { code: 'VISA', number: '0100', title: 'Studio Foundation', grade: 'S*', credit: 1.00, department: 'VISA' },
      ]
    },
    {
      term: 'Fall',
      year: 2023,
      courses: [
        { code: 'CLPS', number: '0010', title: 'Mind, Brain and Behavior', grade: 'A', credit: 1.00, department: 'CLPS' },
        { code: 'CSCI', number: '0150', title: 'Intro to Programming/Comp Sci', grade: 'A', credit: 1.00, department: 'CSCI' },
        { code: 'ENGN', number: '0032', title: 'Intro to Engineering: Design', grade: 'S*', credit: 1.00, department: 'ENGN' },
        { code: 'MATH', number: '0520', title: 'Linear Algebra', grade: 'A', credit: 1.00, department: 'MATH' },
      ]
    }
  ]

  // Group semesters by academic year (Freshman, Sophomore, Junior)
  const academicYears: AcademicYear[] = []
  
  // Group by academic year pairs
  const semesterMap = new Map<string, Semester>()
  
  semesters.forEach(semester => {
    const key = `${semester.term}-${semester.year}`
    semesterMap.set(key, semester)
  })
  
  // Academic years: Junior (2025-2026), Sophomore (2024-2025), Freshman (2023-2024)
  const yearPairs = [
    { fall: 2025, spring: 2026 },  // Junior
    { fall: 2024, spring: 2025 },  // Sophomore
    { fall: 2023, spring: 2024 }   // Freshman
  ]
  
  yearPairs.forEach(({ fall: fallYear, spring: springYear }) => {
    const fall = semesterMap.get(`Fall-${fallYear}`)
    const spring = semesterMap.get(`Spring-${springYear}`)
    
    // Only create group if we have at least one semester
    if (fall || spring) {
      academicYears.push({
        fallYear,
        springYear,
        fall: fall || null,
        spring: spring || null
      })
    }
  })
  
  // Get year name (Freshman, Sophomore, Junior)
  const getYearName = (fallYear: number): string => {
    const currentYear = 2025
    const yearDiff = currentYear - fallYear
    if (yearDiff === 0) return 'Junior'
    if (yearDiff === 1) return 'Sophomore'
    if (yearDiff === 2) return 'Freshman'
    return `${fallYear}-${fallYear + 1}`
  }

  // Department colors
  const departmentColors: { [key: string]: string } = {
    'CSCI': '#5B8FC5', // Computer Science - Blue
    'ENGN': '#C9A961', // Engineering - Gold
    'MATH': '#764ba2', // Mathematics - Purple
    'PHYS': '#4facfe', // Physics - Light Blue
    'APMA': '#667eea', // Applied Math - Indigo
    'VISA': '#f093fb', // Visual Art - Pink
    'CLPS': '#8B9FA8', // Cognitive, Linguistic & Psychological Sciences - Teal
    'RELS': '#9FB3C7', // Religious Studies - Light Blue-Gray
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const getDepartmentColor = (dept: string): string => {
    return departmentColors[dept] || '#8892b0'
  }

  return (
    <section id="coursework" className="coursework" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Relevant Coursework</h2>
        <p className="coursework-intro">
          An overview of my academic journey at Brown University, organized by semester
        </p>
        
        <div className="semesters-container">
          {academicYears.map((academicYear) => (
            <div key={`${academicYear.fallYear}-${academicYear.springYear}`} className="academic-year-group">
              <h3 className="academic-year-title">
                {getYearName(academicYear.fallYear)} Year ({academicYear.fallYear} - {academicYear.springYear})
              </h3>
              
              <div className="year-semesters">
                {/* Fall Semester - Left */}
                <div className="semester-column semester-fall">
                  {academicYear.fall && (
                    <>
                      <h4 className="semester-title">Fall {academicYear.fallYear}</h4>
                      <div className="courses-grid">
                        {academicYear.fall.courses.map((course) => {
                          const deptColor = getDepartmentColor(course.department)
                          return (
                            <div
                              key={`${course.code}-${course.number}`}
                              className="course-card"
                              style={{
                                '--dept-color': deptColor,
                                '--dept-color-light': `${deptColor}40`,
                                '--dept-color-border': `${deptColor}60`
                              } as React.CSSProperties}
                            >
                              <div className="course-header">
                                <span className="course-code">{course.code}</span>
                                <span className="course-number">{course.number}</span>
                              </div>
                              <h4 className="course-title">{course.title}</h4>
                              <div className="course-footer">
                                <span className="course-grade">
                                  {course.grade ? (
                                    <span className={`grade-badge ${course.grade === 'A' ? 'grade-a' : ''}`}>
                                      {course.grade}
                                    </span>
                                  ) : (
                                    <span className="grade-badge grade-in-progress">In Progress</span>
                                  )}
                                </span>
                                <span className="course-credit">{course.credit} Credit{course.credit !== 1 ? 's' : ''}</span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </>
                  )}
                </div>

                {/* Spring Semester - Right */}
                <div className="semester-column semester-spring">
                  {academicYear.spring && (
                    <>
                      <h4 className="semester-title">Spring {academicYear.springYear}</h4>
                      <div className="courses-grid">
                        {academicYear.spring.courses.map((course) => {
                          const deptColor = getDepartmentColor(course.department)
                          return (
                            <div
                              key={`${course.code}-${course.number}`}
                              className="course-card"
                              style={{
                                '--dept-color': deptColor,
                                '--dept-color-light': `${deptColor}40`,
                                '--dept-color-border': `${deptColor}60`
                              } as React.CSSProperties}
                            >
                              <div className="course-header">
                                <span className="course-code">{course.code}</span>
                                <span className="course-number">{course.number}</span>
                              </div>
                              <h4 className="course-title">{course.title}</h4>
                              <div className="course-footer">
                                <span className="course-grade">
                                  {course.grade ? (
                                    <span className={`grade-badge ${course.grade === 'A' ? 'grade-a' : ''}`}>
                                      {course.grade}
                                    </span>
                                  ) : (
                                    <span className="grade-badge grade-in-progress">In Progress</span>
                                  )}
                                </span>
                                <span className="course-credit">{course.credit} Credit{course.credit !== 1 ? 's' : ''}</span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Coursework

