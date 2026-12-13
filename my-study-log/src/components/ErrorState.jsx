//에러 컴포넌트
function ErrorState(props) {
  return (
    <div>
      <p>오류가 발생했습니다: {props.message}</p>
    </div>
  )
}

export default ErrorState