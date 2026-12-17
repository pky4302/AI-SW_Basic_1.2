import { useState, useEffect } from 'react'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import RecordForm from '../components/RecordForm'
import RecordList from '../components/RecordList'
import EmptyState from '../components/EmptyState'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import { getRecords, 
         createRecord,
         deleteRecord, 
         updateRecord,
        } from '../lib/records'

function HomePage() {

    //공부기록 배열 상태관리
    const [records, setRecords] = useState([])

    //로딩 상태관리
    const [loading, setLoading] = useState(true)

    //에러 상태관리
    const [error, setError] = useState('')

    //중복등록방지
    const [submitting, setSubmitting] = useState(false)

    //학습기록 수정 상태관리
    const [editingId, setEditingId] = useState(null)
    const [editTitle, setEditTitle] = useState('')
    const [editSubject, setEditSubject] = useState('')

    //학습제목 추가 상태관리
    const [newTitle, setNewTitle] = useState('')

    //과목추가 상태관리
    const [newSubject, setNewSubject] = useState('')

    //학습날짜추가 상태관리
    const [newDate, setNewDate] = useState('')

    //검색 상태관리
    const [searchTerm, setSearchTerm] = useState('')

    //오류메시지 상태관리
    const [titleError, setTitleError] = useState('')
    const [editTitleError, setEditTitleError] = useState('')
    const [submitError, setSubmitError] = useState('')

    //첫마운트 때 조회 콜백
    useEffect(() => {
        async function fetchRecords() {
            try {
                const data = await getRecords()
                setRecords(data) //여기서 record 상태변경 저장
            }
            catch (error) {
                setError('학습 기록을 불러오지 못했습니다.')
            }
            finally {
                setLoading(false)
            }
        }

        fetchRecords()
    }, [])

    //supabase 조회 실패시
    if (loading) {
        return <Loading message="데이터를 불러오는 중입니다." />
    }

    if (error) {
        return <ErrorState message={error} />
    }

    //기록추가
    async function addRecord() {
            if (newTitle.trim() === '') {
            setTitleError('학습 제목을 입력해 주세요.')
            return
            }

            setTitleError('')
            
            setSubmitting(true)
            try {
                setSubmitError('')
                const savedRecord = await createRecord({
                    title: newTitle,
                    subject: newSubject.trim() || '기타',
                    date: newDate,
                })

                setRecords([...records, savedRecord])
            }
            catch (error) {
                setSubmitError('학습 기록 등록에 실패했습니다.')
            }
            finally {
                setSubmitting(false)
            }

            //입력창 초기화
            setNewTitle('')
            setNewSubject('')
            setNewDate('')
            setTitleError('')
    }

    //기록삭제
    async function handleDeleteRecord(id) {

        try {
            await deleteRecord(id)

            setRecords(records.filter((record) => record.id !== id))
        }
        catch (error) {
            setSubmitError('학습 기록 삭제에 실패했습니다.')
        }
    }

    //기록수정
    async function startEdit(id, title, subject) {
        setEditingId(id)
        setEditTitle(title)
        setEditSubject(subject)
        setEditTitleError('')
    }

    //기록저장
    async function saveEdit(id) {
        if (editTitle.trim() === "") {
            setEditTitleError('수정할 학습 제목을 입력해 주세요.')
            return
        }

        setEditTitleError('')
        
        try {
            const updatedRecord = await updateRecord (id, {
                title: editTitle,
                subject: editSubject
            })
        
        setRecords(
            records.map((record) =>
            record.id === id
                ? updatedRecord : record
            )
          )
          
        }
        catch (error) {
            setSubmitError('학습 기록 수정에 실패했습니다.')
        }

        setEditingId(null)
        setEditTitle('')
        setEditSubject('')
        setEditTitleError('')
    }

    //수정취소
    function cancelEdit() {
        setEditingId(null)
        setEditTitle('')
        setEditSubject('')
        setEditTitleError('')
    }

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

            <RecordForm
                newTitle={newTitle}
                newSubject={newSubject}
                newDate={newDate}
                titleError={titleError}
                onTitleChange={(value) => {
                    setNewTitle(value)
                    setTitleError('')
                }}
                onSubjectChange={setNewSubject}
                onDateChange={setNewDate}
                onSubmit={addRecord}
            />

            {submitError && <ErrorState message={submitError} />}

            {records.length === 0 ? (
                <EmptyState message='아직 등록된 학습 기록이 없습니다.' />
            ) : (
                <RecordList
                records={filteredRecords}
                onDelete={handleDeleteRecord}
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
                submitting={submitting}
                />
                )
            }
        </div>
    )
}

export default HomePage