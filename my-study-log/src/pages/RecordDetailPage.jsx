import { useParams } from 'react-router-dom' //url에 붙은 id 파라미터로 쓰기
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import { Link } from 'react-router-dom'
import useRecord from '../hooks/userRecord'

function RecordDetailPage() {

    //url id 파라미터
    const { id } = useParams()

    //hooks
    const { record, loading, error } = useRecord(id)

    if (loading) {
        return <Loading message="상세데이터를 불러오는 중입니다." />
    }

    if (error) {
        return <ErrorState message={error} />
    }

    return (
        <div className="record-card">
            <h1>학습 기록 상세</h1>
            
            <h2>{record.title}</h2>
            <p>과목: {record.subject}</p>
            <p>학습 날짜: {record.date}</p>

            <Link to={`/records/${id}/edit`}>
                수정하기
            </Link>
        </div>
    )
}

export default RecordDetailPage