<template>
  <div class="section">
    <h3 class="section__title"><slot name="title"></slot></h3>
    <div class="section__content">
      <div class="section__content-item">
        <span class="section__text"><slot name="first-row"></slot></span>
      </div>
      <div class="section__content-item">
        <span class="section__text"><slot name="second-row"></slot></span>
      </div>
      <div class="section__content-item">
        <span class="section__text"><slot name="third-row"></slot></span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.section {
  display: flex;
  flex-direction: column;
  width: calc(30% - 15px);
  height: 200px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  border: 1px solid #e3f2fd;

  &:last-child {
    margin-bottom: 0;
  }

  &__title {
    color: #1976d2;
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 16px 0;
    padding-bottom: 8px;
    border-bottom: 1px solid #bbdefb;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__content-item {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__text {
    color: #424242;
    margin: 0;
    line-height: 1.5;

    &--company {
      color: #1565c0;
      font-weight: 600;
    }
  }

  @media (max-width: 992px) {
    width: calc(50% - 15px);
  }

  @media (max-width: 768px) {
    padding: 16px;
    height: 175px;
    width: 100%;

    &__title {
      font-size: 16px;
    }
  }
}
</style>
