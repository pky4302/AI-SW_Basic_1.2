import { supabase } from "./supabase"

// .select()
// .single() 추가한 하나 반환

//조회
export async function getRecords() {
    const { data, error } = await supabase
        .from('records')
        .select('*')
        .order('date', { ascending: false })

    if (error) {
        throw error
    }

    return data
}

//입력
export async function createRecord(record) {
    const { data, error } = await supabase
        .from('records')
        .insert([record])
        .select()
        .single()

    if (error) {
        throw error
    }

    return data
}

//수정
export async function updateRecord(id, record) {
    const { data, error } = await supabase
        .from('records')
        .update(record)
        .eq('id', id)
        .select()
        .single()

    if (error) {
        throw error
    }

    return data
}

//삭제
export async function deleteRecord(id) {
    const { error } = await supabase
        .from('records')
        .delete()
        .eq('id', id)

        if (error) {
            throw error
        }
}

//상세
export async function getRecordById(id) {
    const { data, error } = await supabase
        .from('records')
        .select('*')
        .eq('id', id)
        .single()
    
        if (error) {
            throw error
        }

        return data
}
