import { supabase } from '@/lib/supabase';
import GuestbookClient from '@/components/GuestbookClient';
import { Message } from '@/types';

export const revalidate = 0;

export default async function Home() {
  const { data } = await supabase
    .from('messages')
    .select('id, nickname, content, created_at')
    .order('created_at', { ascending: false })
    .limit(20);

  const initialMessages = (data as Message[]) || [];

  return <GuestbookClient initialMessages={initialMessages} />;
}
