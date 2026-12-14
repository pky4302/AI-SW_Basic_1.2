import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import { useNavigate } from 'react-router-dom' //자동 이동
import { updateRecord } from '../lib/records'
import useRecord from '../hooks/userRecord'

function RecordEditPage() {

  const [editTitle, setEditTitle] = useState('')
  const [editSubject, setEditSubject] = useState('')
  const [editDate, setEditDate] = useState('')

  const { id } = useParams()

  //hooks
    const { record, loading, error } = useRecord(id)

  const navigate = useNavigate()

  useEffect(() => {
    if (record) {
      setEditTitle(record.title)
      setEditSubject(record.subject)
      setEditDate(record.date)
    }
  }, [record])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorState message={error} />
  }

  async function handleUpdate() {
    try {
      await updateRecord(id, {
        title: editTitle,
        subject: editSubject,
        date: editDate,
      })

      
      navigate(`/records/${id}`)
    }
    catch (error) {
      setError('학습 기록 수정에 실패했습니다.')
    }

  }




  return (
    <div>
      <h1>학습 기록 수정</h1>

      <input 
        type="text"
        value={editTitle}
        onChange={(event) => setEditTitle(event.target.value)}
        placeholder="학습 제목을 입력하세요"
      />

      <input
        type="text"
        value={editSubject}
        onChange={(event) => setEditSubject(event.target.value)}
        placeholder="학습 과목을 입력하세요"
      />

      <button onClick={handleUpdate}>
        수정 저장
      </button>
    </div>
  )
}

export default RecordEditPage