import { supabase } from "./supabase"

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
