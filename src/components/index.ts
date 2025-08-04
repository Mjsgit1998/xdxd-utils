import { defineComponent, h } from 'vue';

/**
 * 简单的按钮组件示例
 */
export const XButton = defineComponent({
  name: 'XButton',
  props: {
    type: {
      type: String,
      default: 'default',
      validator: (value: string) => ['default', 'primary', 'success', 'warning', 'danger'].includes(value)
    },
    size: {
      type: String,
      default: 'medium',
      validator: (value: string) => ['small', 'medium', 'large'].includes(value)
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  setup(props, { slots }) {
    const getClass = () => {
      return [
        'x-button',
        `x-button--${props.type}`,
        `x-button--${props.size}`,
        { 'is-disabled': props.disabled }
      ];
    };

    return () => h(
      'button',
      {
        class: getClass(),
        disabled: props.disabled
      },
      slots.default && slots.default()
    );
  }
});

/**
 * 简单的卡片组件示例
 */
export const XCard = defineComponent({
  name: 'XCard',
  props: {
    title: {
      type: String,
      default: ''
    },
    shadow: {
      type: String,
      default: 'always',
      validator: (value: string) => ['always', 'hover', 'never'].includes(value)
    }
  },
  setup(props, { slots }) {
    return () => h(
      'div',
      {
        class: ['x-card', `x-card--${props.shadow}-shadow`]
      },
      [
        props.title ? h(
          'div',
          { class: 'x-card__header' },
          props.title
        ) : null,
        h(
          'div',
          { class: 'x-card__body' },
          slots.default && slots.default()
        )
      ]
    );
  }
});