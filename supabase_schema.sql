-- Supabase SQL Editor에서 실행할 테이블 생성 스키마입니다.

create table messages (
  id uuid default gen_random_uuid() primary key,
  nickname text not null,
  password text not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- (선택 사항) Row Level Security (RLS) 비활성화 또는 허용 정책 설정
-- 현재 프로젝트는 별도의 로그인 세션을 사용하지 않고 비밀번호 필드로만 검증하므로
-- public 엑세스를 허용해주어야 합니다.

alter table messages enable row level security;

-- 누구나 방명록 글을 읽을 수 있습니다.
create policy "Allow public read access" on messages for select using (true);

-- 누구나 방명록 글을 작성할 수 있습니다.
create policy "Allow public insert access" on messages for insert with check (true);

-- 누구나 삭제를 요청할 수는 있으나, 클라이언트 코드(GuestbookClient.tsx)에서 비밀번호 일치 여부를 검증합니다.
create policy "Allow public delete access" on messages for delete using (true);
