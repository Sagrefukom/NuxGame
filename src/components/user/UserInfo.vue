<script setup lang="ts">
import { useLoginStore } from '@/stores/login'
import UserInfoSection from '@/components/user/UserInfoSection.vue'

const loginStore = useLoginStore()
</script>

<template>
  <div class="user-info" v-if="loginStore.currentUser">
    <div class="user-info__card">
      <div class="user-info__header">
        <h2 class="user-info__name">{{ loginStore.currentUser.name }}</h2>
        <p class="user-info__username">@{{ loginStore.currentUser.username }}</p>
      </div>
      <div class="user-info__wrapper">
        <UserInfoSection>
          <template #title>Contact information</template>
          <template #first-row>{{ loginStore.currentUser.email }}</template>
          <template #second-row>{{ loginStore.currentUser.phone }}</template>
          <template #third-row>{{ loginStore.currentUser.website }}</template>
        </UserInfoSection>
        <UserInfoSection>
          <template #title>Address</template>
          <template #first-row
            >{{ loginStore.currentUser.address.street }},
            {{ loginStore.currentUser.address.suite }}</template
          >
          <template #second-row
            >{{ loginStore.currentUser.address.city }},
            {{ loginStore.currentUser.address.zipcode }}</template
          >
          <template #third-row
            >Coords: {{ loginStore.currentUser.address.geo.lat }},
            {{ loginStore.currentUser.address.geo.lng }}</template
          >
        </UserInfoSection>
        <UserInfoSection>
          <template #title>Company</template>
          <template #first-row>
            <span class="user-info__company"> {{ loginStore.currentUser.company.name }}</span>
          </template>
          <template #second-row>{{ loginStore.currentUser.company.catchPhrase }}</template>
          <template #third-row>{{ loginStore.currentUser.company.bs }}</template>
        </UserInfoSection>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.user-info {
  padding: 20px;
  font-family: 'Arial', sans-serif;
  width: 100%;

  &__card {
    display: flex;
    flex-direction: column;
    background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 8px 32px rgba(33, 150, 243, 0.15);
    border: 1px solid #90caf9;
    width: 100%;
    margin: 0 auto;
  }

  &__header {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 15px;
    text-align: center;
    margin-bottom: 15px;
    padding-bottom: 20px;
    border-bottom: 2px solid #90caf9;
  }

  &__wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__name {
    color: #1565c0;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.2;
  }

  &__username {
    color: #64b5f6;
    font-size: 18px;
    font-weight: 500;
    margin: 0;
  }

  &__company {
    color: #1565c0;
    font-weight: 600;
  }

  @media (max-width: 992px) {
    &__wrapper {
      flex-wrap: wrap;
      gap: 30px;
    }
  }

  @media (max-width: 768px) {
    &__wrapper {
      flex-direction: column;
      gap: 15px;
    }

    &__card {
      padding: 20px;
    }

    &__name {
      font-size: 24px;
    }

    &__username {
      font-size: 16px;
    }
  }

  @media (max-width: 480px) {
    &__card {
      padding: 16px;
    }

    &__name {
      font-size: 22px;
    }

    &__content {
      gap: 5px;
    }
  }
}
</style>
