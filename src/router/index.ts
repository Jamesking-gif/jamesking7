import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import AccountView from '../views/Account.vue'
import WritingListView from '../views/WritingList.vue'
import EditWritingView from '../views/EditWriting.vue'
import DevelopersView from '../views/Developers.vue'
import IntroductionView from '../views/Introduction.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/account',
      name: 'account',
      component: AccountView,
      meta: {
        title: '계정 - 큰별문학상'
      }
    },
    {
      path: '/writing/list/:kind',
      name: 'writing-list',
      component: WritingListView,
      meta: {
        title: '글 목록 - 큰별문학상'
      }
    },
    {
      path: '/writing/edit/:writingId',
      name: 'writing-edit',
      component: EditWritingView,
      meta: {
        title: '글 수정 - 큰별문학상'
      }
    },
    {
      path: '/developers',
      name: 'developers',
      component: DevelopersView,
      meta: {
        title: '개발자 - 큰별문학상'
      }
    },
    {
      path: '/introduction',
      name: 'introduction',
      component: IntroductionView,
      meta: {
        title: '사이트 소개 - 큰별문학상'
      }
    }
  ]
})

router.beforeEach((to, _from, next) => {
  if (to.meta?.title) {
    document.title = to.meta.title as string
  } else {
    document.title = '큰별문학상'
  }
  next()
})

export default router
