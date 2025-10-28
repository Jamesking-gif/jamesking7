export const mockGoogleAuthorizationUrl =
  'https://accounts.google.com/o/oauth2/auth?mock=true'

export interface MockApplication {
  id: string
  title: string
  explanation: string
  writer: string
  kind: 'P' | 'V'
  writings: Array<{
    id: string
    title?: string
    contentJson?: string
    writer?: { penName: string }
    generalWriting: {
      title: string
      contentJson: string
      writer: { penName: string }
      likeNumber: number
      commentNumber: number
    }
    likeNumber?: number
    commentNumber?: number
    kind: 'P' | 'V'
    application: { isApplied: boolean }
    isBanned: boolean
  }>
  session: number
  isApplied: boolean
}

export interface MockWriting {
  id: string
  kind: 'P' | 'V'
  application: { isApplied: boolean }
  generalWriting: {
    title: string
    writer: { penName: string }
    likeNumber: number
    commentNumber: number
    contentJson: string
  }
  isBanned: boolean
  title?: string
  contentJson?: string
  writer?: { penName: string }
  likeNumber?: number
  commentNumber?: number
}

export interface MockWritingForEdit {
  id: string
  kind: 'P' | 'V'
  generalWriting: {
    title: string
    contentJson: string
    textLen: number
  }
}

export const writingKindLabel: Record<'P' | 'V', string> = {
  P: '산문',
  V: '운문'
}

export const characterLimit = {
  min: 6000,
  max: 20000
}

export const mockApplications: MockApplication[] = [
  {
    id: 'mock-application-verse',
    title: '예시 운문 지원서',
    explanation: '모의 데이터입니다.',
    writer: '예시 필명',
    kind: 'V',
    writings: [
      {
        id: 'mock-writing-verse-1',
        title: '달빛 아래에서',
        contentJson: '',
        writer: { penName: '예시 필명' },
        likeNumber: 12,
        commentNumber: 3,
        kind: 'V',
        application: { isApplied: true },
        generalWriting: {
          title: '달빛 아래에서',
          contentJson: '',
          writer: { penName: '예시 필명' },
          likeNumber: 12,
          commentNumber: 3
        },
        isBanned: false
      }
    ],
    session: 1,
    isApplied: true
  },
  {
    id: 'mock-application-prose',
    title: '예시 산문 지원서',
    explanation: '모의 데이터입니다.',
    writer: '또 다른 필명',
    kind: 'P',
    writings: [
      {
        id: 'mock-writing-prose-1',
        title: '별 헤는 밤 기록',
        contentJson: '',
        writer: { penName: '또 다른 필명' },
        likeNumber: 5,
        commentNumber: 1,
        kind: 'P',
        application: { isApplied: true },
        generalWriting: {
          title: '별 헤는 밤 기록',
          contentJson: '',
          writer: { penName: '또 다른 필명' },
          likeNumber: 5,
          commentNumber: 1
        },
        isBanned: false
      }
    ],
    session: 1,
    isApplied: true
  }
]

export const mockWritingList: Record<'verse' | 'prose', MockWriting[]> = {
  verse: [
    {
      id: 'mock-writing-verse-1',
      title: '달밤의 노래',
      contentJson: '',
      writer: { penName: '예시 운문 작가' },
      likeNumber: 24,
      commentNumber: 3,
      kind: 'V',
      application: { isApplied: true },
      generalWriting: {
        title: '달밤의 노래',
        writer: { penName: '예시 운문 작가' },
        likeNumber: 24,
        commentNumber: 3,
        contentJson: ''
      },
      isBanned: false
    },
    {
      id: 'mock-writing-verse-2',
      title: '별빛의 시',
      contentJson: '',
      writer: { penName: '예시 운문 작가 B' },
      likeNumber: 18,
      commentNumber: 2,
      kind: 'V',
      application: { isApplied: true },
      generalWriting: {
        title: '별빛의 시',
        writer: { penName: '예시 운문 작가 B' },
        likeNumber: 18,
        commentNumber: 2,
        contentJson: ''
      },
      isBanned: false
    }
  ],
  prose: [
    {
      id: 'mock-writing-prose-1',
      title: '어느 봄날의 기록',
      contentJson: '',
      writer: { penName: '예시 산문 작가' },
      likeNumber: 21,
      commentNumber: 4,
      kind: 'P',
      application: { isApplied: true },
      generalWriting: {
        title: '어느 봄날의 기록',
        writer: { penName: '예시 산문 작가' },
        likeNumber: 21,
        commentNumber: 4,
        contentJson: ''
      },
      isBanned: false
    },
    {
      id: 'mock-writing-prose-2',
      title: '낡은 서랍을 열다',
      contentJson: '',
      writer: { penName: '예시 산문 작가 B' },
      likeNumber: 12,
      commentNumber: 1,
      kind: 'P',
      application: { isApplied: true },
      generalWriting: {
        title: '낡은 서랍을 열다',
        writer: { penName: '예시 산문 작가 B' },
        likeNumber: 12,
        commentNumber: 1,
        contentJson: ''
      },
      isBanned: false
    }
  ]
}

export const mockWritingForEdit: MockWritingForEdit = {
  id: 'mock-writing-prose-1',
  kind: 'P',
  generalWriting: {
    title: '예시 작품 제목',
    contentJson: JSON.stringify({
      time: Date.now(),
      blocks: [
        {
          type: 'header',
          data: { text: '예시 작품 제목', level: 2 }
        },
        {
          type: 'paragraph',
          data: {
            text: '이 영역은 글쓰기 화면을 재현하기 위해 준비된 예시 본문입니다. 실제 서비스에서는 에디터에서 작성한 내용이 표시됩니다.'
          }
        }
      ],
      version: '2.26.5'
    }),
    textLen: 98
  }
}

export const mockUser = {
  penName: 'Mock 필명',
  userState: 0
}

export const mockFestivalInfo = {
  isClosed: true,
  userState: 0,
  penName: 'Mock 필명'
}
