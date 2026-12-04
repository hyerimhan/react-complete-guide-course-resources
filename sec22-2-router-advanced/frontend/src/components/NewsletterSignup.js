import { useFetcher } from 'react-router-dom';

import { useEffect } from 'react';
import classes from './NewsletterSignup.module.css';

function NewsletterSignup() {
  // useFetcher()는 라우트 변경없이 배후에서 요청을 전송할때 사용.
  // 라우터 변경하지 않은 상태에서 action이나 loader와 상호작용하려는 경우
  // 공통된 컴포넌트가 있거나 같은 페이지에서 여러번 사용되는 컴포넌트가 있을 경우
  // 데이터만 업데이트하거나 받으려고 할 때 사용
  const fetcher = useFetcher();
  const { data, state } = fetcher;

  useEffect(() => {
    // 'idle': 더 이상 action이나 loader를 실행하지 않고 있을 때
    if (state === 'idle' && data && data.message) {
      window.alert(data.message);
    }
  }, [data, state]);

  return (
    <fetcher.Form
      method="post"
      action="/newsletter"
      className={classes.newsletter}
    >
      <input
        type="email"
        name="email"
        placeholder="Sign up for newsletter..."
        aria-label="Sign up for newsletter"
      />
      <button>Sign up</button>
    </fetcher.Form>
  );
}

export default NewsletterSignup;
