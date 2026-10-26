import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AppCarousel from '../components/AppCarousel.vue';
import vuetify from '../plugins/vuetify.js';

describe('AppCarousel Component', () => {
  const sampleApps = [
    {
      id: 'netflix',
      name: 'Netflix',
      appId: '1',
      nameSpace: 3,
      color: '#E50914',
      icon: 'https://image-api-prod.smartcasttv.com/api/brandimage/500000018/app-row-square?from=csapp'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      appId: '1',
      nameSpace: 5,
      color: '#FF0000'
    }
  ];

  it('renders full-container icon image without text when icon is present, and falls back to icon + name text otherwise', async () => {
    const wrapper = mount(AppCarousel, {
      props: {
        apps: sampleApps
      },
      global: {
        plugins: [vuetify]
      }
    });

    const cards = wrapper.findAll('.app-card');
    expect(cards.length).toBe(2);

    // First card has an icon URL: renders <img> and hides app name text
    const firstCardImg = cards[0].find('img.app-card-icon');
    expect(firstCardImg.exists()).toBe(true);
    expect(firstCardImg.attributes('src')).toBe(sampleApps[0].icon);
    expect(firstCardImg.attributes('alt')).toBe('Netflix');
    expect(cards[0].text()).toBe('');

    // Second card has no icon URL: renders fallback v-icon and app name text
    expect(cards[1].find('img.app-card-icon').exists()).toBe(false);
    expect(cards[1].find('.v-icon').exists()).toBe(true);
    expect(cards[1].text()).toContain('YouTube');

    // If image fails to load, falls back to v-icon + app name text
    await firstCardImg.trigger('error');
    expect(cards[0].find('img.app-card-icon').exists()).toBe(false);
    expect(cards[0].find('.v-icon').exists()).toBe(true);
    expect(cards[0].text()).toContain('Netflix');

    await cards[0].trigger('click');
    expect(wrapper.emitted('launch')?.[0]).toEqual([sampleApps[0]]);

    await cards[1].trigger('click');
    expect(wrapper.emitted('launch')?.[1]).toEqual([sampleApps[1]]);
  });
});
