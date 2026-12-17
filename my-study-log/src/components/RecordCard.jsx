import { Link } from 'react-router-dom'

// 학습기록카드 컴포넌트
function RecordCard(props) {
  return (
    <div className="record-card">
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
          <h2>
            <Link to={`/records/${props.id}`}>
              {props.title}
            </Link>
          </h2>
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

export default RecordCard