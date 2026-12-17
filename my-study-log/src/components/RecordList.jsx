import RecordCard from "./RecordCard"

//기록 컴포넌트
function RecordList(props) {
  return (
    <div className="record-list" >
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
    </div>
  )
}

export default RecordList