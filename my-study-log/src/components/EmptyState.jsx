//목록이 하나도 없을 때 안내 컴포넌트
function EmptyState(props) {
  return (
    <div>
      <p>{props.message}</p>
    </div>
  )
}

export default EmptyState