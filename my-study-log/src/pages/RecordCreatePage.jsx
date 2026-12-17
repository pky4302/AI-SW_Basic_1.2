import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createRecord } from '../lib/records'
import ErrorState from '../components/EmptyState'


function RecordCreatePage() {

    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [subject, setSubject] = useState('')
    const [date, setDate] = useState('')
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit() {
        if (!title.trim()) {
            setError('학습 제목을 입력해 주세요.')
            return
        }

        if (!date) {
            setError('학습 날짜를 선택해 주세요.')
            return
        }
    

    setSubmitting(true)
    setError('')

    try {
        await createRecord({
            title: title.trim(),
            subject: subject.trim() || '기타',
            date: date,
        })

        navigate('/')
    }
    catch (error) {
        setError('학습 기록 등록에 실패했습니다.')
    }
    finally {
        setSubmitting(false)
    }
}

    return (
        <div className='form-area'>
            <h1>학습 기록 등록</h1>
            
            <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="학습 제목을 입력하세요"
            />

            <input
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="학습 과목을 입력하세요"
            />

            <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
            />

            {error && <ErrorState message={error} />}

            <button
                onClick={handleSubmit}
                disabled={submitting}
            >
                    {submitting ? '저장 중...' : '기록 등록'}
            </button>
        </div>
    )
}

export default RecordCreatePage