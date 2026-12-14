import { useState, useEffect } from 'react'
import { getRecordById } from '../lib/records'

function useRecord(id) {
    const [record, setRecord] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchRecord() {
            try {
                const data = await getRecordById(id)
                setRecord(data)
            }
            catch (error) {
                setError('학습 기록을 불러오지 못했습니다.')
            }
            finally {
                setLoading(false)
            }
        }

        fetchRecord()
    }, [id])

    return { record, loading, error}
}

export default useRecord