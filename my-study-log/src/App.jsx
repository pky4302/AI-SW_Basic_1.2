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
      {props.editingId === props.id ? (
        <input
          value={props.editTitle}
          onChange={(event) => props.onTitleChange(event.target.value)}
          />
        ) : (
          <h2>{props.title}</h2>
        )
      }
      
      <p>학습분야: {props.subject}</p>
      <p>학습날짜: {props.date}</p>

      {props.editingId === props.id ? (
        <button onClick={() => props.onSave(props.id)}>
          저장
        </button>
      ) : (
        <button onClick={() => props.onEdit(props.id, props.title)}>
          수정
        </button>
       )
      }

      <button onClick={() => props.onDelete(props.id)}>
        삭제
      </button>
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

   const [newTitle, setNewTitle] = useState('')
   const [editingId, setEditingId] = useState(null)
   const [editTitle, setEditTitle] = useState('')


  function addRecord() {
    if (newTitle.trim() === '') {
      alert('학습 제목을 입력해 주세요.')
      return
    }

    const newRecord = {
      id: Date.now(),
      title: newTitle,
      subject: '기타',
      date: '2026-12-10',
    }

    setRecords([...records, newRecord])
    setNewTitle('')
  }

   function deleteRecord(id) {
      setRecords(records.filter((record) => record.id !== id))
   }

   function startEdit(id, title) {
      setEditingId(id)
      setEditTitle(title)
   }

   function saveEdit(id) {
      setRecords(
        records.map((record) =>
          record.id === id
            ? {...record, title: editTitle}
            : record  
        )
      )

      setEditingId(null)
      setEditTitle('')
   }

   console.log(editingId)
  
  return (
    <div>
      <Header
        title="My Study Log"
        description="나의 학습 기록을 관리하는 서비스입니다."
      />

      <p>총 학습 기록: {records.length}</p>

      <input
        type="text"
        value={newTitle}
        onChange={(event) => setNewTitle(event.target.value)}
        placeholder='학습 제목을 입력하세요'
      />

      <p>입력 중인 제목: {newTitle}</p>

      <button onClick={addRecord}>
        기록추가
      </button>

      {records.map((record) => (
        <RecordCard
          key={record.id}
          id={record.id}
          title={record.title}
          subject={record.subject}
          date={record.date}
          onDelete={deleteRecord}
          onEdit={startEdit}
          editingId={editingId}
          editTitle={editTitle}
          onTitleChange={setEditTitle}
          onSave={saveEdit}
          />
      ))}
    </div>
  )
}

export default App