import { useState } from 'react'
import './App.css'


//헤더
function Header(props) {
  return (
    <header>
        <h1>{props.title}</h1>
        <p>{props.description}</p>
    </header>
  )
}

// 학습기록카드 컴포넌트
function RecordCard(props) {
  return (
    <div>
      <h2>{props.title}</h2>
      <p>학습분야: {props.subject}</p>
      <p>학습날짜: {props.date}</p>
    </div>
  )
}



function App() {
  const [records, setRecords] = useState([
    {
      id: 1,
      title: 'React 기초 공부',
      subject: '프론트엔드',
      date: '2026-12-10',
    },
    {
      id: 2,
      title: 'Python 복습',
      subject: '프로그래밍',
      date: '2026-12-09',
    },
  ])

  function addRecord() {
    const newRecord = {
      id: records.length + 1,
      title: '새로운 학습 기록',
      subject: '기타',
      date: '2026-12-10',
    }

    setRecords([...records, newRecord])
  }
  
  return (
    <div>
      <Header
        title="My Study Log"
        description="나의 학습 기록을 관리하는 서비스입니다."
      />

      <p>총 학습 기록: {records.length}</p>

      <button onClick={addRecord}>
        기록추가
      </button>

      {records.map((record) => (
        <RecordCard
          key={record.id}
          title={record.title}
          subject={record.subject}
          date={record.date}
          />
      ))}
    </div>
  )
}

export default App