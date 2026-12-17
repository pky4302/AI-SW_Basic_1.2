//기록입력 컴포넌트
function RecordForm(props) {
  return (
    <div className="form-area">

      <input
        type="text"
        value={props.newTitle}
        onChange={(event) => props.onTitleChange(event.target.value)}
        placeholder='학습 제목을 입력하세요'
      />

      {props.titleError && (
        <p>{props.titleError}</p>
      )}

      <input
        type='text'
        value={props.newSubject}
        onChange={(event) => props.onSubjectChange(event.target.value)}
        placeholder='학습 과목을 입력하세요'
      />

      <input
        type='date'
        value={props.newDate}
        onChange={(event) => props.onDateChange(event.target.value)}
      />

      <p>입력 중인 제목: {props.newTitle}</p>

      <button 
        onClick={props.onSubmit}
        disabled={props.submitting}
      >
        {props.submitting ? '저장 중...' : '기록추가'}
      </button>
    </div>
  )
}

export default RecordForm