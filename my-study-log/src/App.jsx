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
        <div>
        <input
          value={props.editTitle}
          onChange={(event) => {props.onTitleChange(event.target.value), props.onEditTitleError('')}}
          />

          {props.editTitleError && (
            <p>{props.editTitleError}</p>
          )}
          
          <input
            value={props.editSubject}
            onChange={(event) => props.onSubjectChange(event.target.value)}
          />
          </div>
        ) : (
          <h2>{props.title}</h2>
        )
      }
      
      <p>학습분야: {props.subject}</p>
      <p>학습날짜: {props.date}</p>

      {props.editingId === props.id ? (
        <div>
        <button onClick={() => props.onSave(props.id)}>
          저장
        </button>

        <button onClick={props.onCancel}>
          취소
        </button>
        </div>

      ) : (
        <button onClick={() => props.onEdit(props.id, props.title, props.subject)}>
          수정
        </button>
       )
      }

      {props.editingId !== props.id && (
        <button onClick={() => props.onDelete(props.id)}>
          삭제
        </button>
      )}

    </div>
  )
}

//기록 컴포넌트
function RecordList(props) {
  return (
    <>
      {props.records.map((record) => (
        <RecordCard
          key={record.id}
          id={record.id}
          title={record.title}
          subject={record.subject}
          date={record.date}
          onDelete={props.onDelete}
          onEdit={props.onEdit}
          editingId={props.editingId}
          editTitle={props.editTitle}
          editSubject={props.editSubject}
          editTitleError={props.editTitleError}
          onEditTitleError={props.onEditTitleError}
          onTitleChange={props.onTitleChange}
          onSubjectChange={props.onSubjectChange}
          onSave={props.onSave}
          onCancel={props.onCancel}
        />
      ))}
    </>
  )
}

//검색 컴포넌트
function SearchBar(props) {
  return (
    <div>
      <input
        type="text"
        value={props.searchTerm}
        onChange={(event) => props.onSearchChange(event.target.value)}
        placeholder='학습 제목 검색'
      />

      <button onClick={props.onReset}>
        검색 초기화
      </button>
    </div>
  )
}

//기록입력 컴포넌트
// function 









function App() {
  //공부기록 배열 상태관리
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

   //학습제목 수정 상태관리
   const [newTitle, setNewTitle] = useState('')
   const [editingId, setEditingId] = useState(null)
   const [editTitle, setEditTitle] = useState('')
   const [editSubject, setEditSubject] = useState('')

   //과목추가 상태관리
   const [newSubject, setNewSubject] = useState('')

   //학습날짜선택 상태관리
   const [newDate, setNewDate] = useState('')

   //검색 상태관리
   const [searchTerm, setSearchTerm] = useState('')

   //오류메시지 상태관리
   const [titleError, setTitleError] = useState('')
   const [editTitleError, setEditTitleError] = useState('')



  function addRecord() {
    if (newTitle.trim() === '') {
      setTitleError('학습 제목을 입력해 주세요.')
      return
    }

    setTitleError('')

    const newRecord = {
      id: Date.now(),
      title: newTitle,
      subject: newSubject.trim() || '기타',
      date: newDate || '날짜 미지정',
    }

    setRecords([...records, newRecord])
    setNewTitle('')
    setNewSubject('')
    setNewDate('')
  }

   function deleteRecord(id) {
      setRecords(records.filter((record) => record.id !== id))
   }

   function startEdit(id, title, subject) {
      setEditingId(id)
      setEditTitle(title)
      setEditSubject(subject)
      setEditTitleError('')
   }

   function saveEdit(id) {
      if (editTitle.trim() === "") {
        setEditTitleError('수정할 학습 제목을 입력해 주세요.')
        return
      }

      setEditTitleError('')

      setRecords(
        records.map((record) =>
          record.id === id
            ? {
                ...record, 
                title: editTitle.trim(),
                subject: editSubject.trim() || '기타'
              }
            : record  
        )
      )

      setEditingId(null)
      setEditTitle('')
      setEditSubject('')
   }

   function cancelEdit() {
      setEditingId(null)
      setEditTitle('')
      setEditSubject('')
      setEditTitleError('')
   }

   console.log(editingId)
  
   //최신 정렬 배열
   const sortedRecords = [...records].sort((a,b) => {
    return b.date.localeCompare(a.date)
   })

   //검색 결과 배열
   const filteredRecords = sortedRecords.filter((record) => {
    const titleMatch = record.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const subjectMatch = record.subject
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    return titleMatch || subjectMatch
   })

  return (
    <div>
      <Header
        title="My Study Log"
        description="나의 학습 기록을 관리하는 서비스입니다."
      />

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onReset={() => setSearchTerm('')}
      />

      <p>
        전체기록: {records.length}
        검색결과: {filteredRecords.length}
      </p>

      <input
        type="text"
        value={newTitle}
        onChange={(event) => {setNewTitle(event.target.value), setTitleError('')}}
        placeholder='학습 제목을 입력하세요'
      />

      {titleError && (
        <p>{titleError}</p>
      )}

      <input
        type='text'
        value={newSubject}
        onChange={(event) => setNewSubject(event.target.value)}
        placeholder='학습 과목을 입력하세요'
      />

      <input
        type='date'
        value={newDate}
        onChange={(event) => setNewDate(event.target.value)}
      />



      <p>입력 중인 제목: {newTitle}</p>

      <button onClick={addRecord}>
        기록추가
      </button>

      {records.length === 0 ? (
        <p>아직 등록된 학습 기록이 없습니다.</p>
      ) : (
         <RecordList
          records={filteredRecords}
          onDelete={deleteRecord}
          onEdit={startEdit}
          editingId={editingId}
          editTitle={editTitle}
          editSubject={editSubject}
          editTitleError={editTitleError}
          onEditTitleError={setEditTitleError}
          onTitleChange={setEditTitle}
          onSubjectChange={setEditSubject}
          onSave={saveEdit}
          onCancel={cancelEdit}
          />
        )
      }
    </div>
  )
}

export default App