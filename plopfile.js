const camelias = (str) => {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (letter, index) =>
      index === 0 ? letter.toLowerCase() : letter.toUpperCase(),
    )
    .replace(/\s+/g, '');
};

module.exports = function (plop) {
  plop.setGenerator('React template', {
    description: 'craete react template',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: '请输入文件名称',
      },
      {
        type: 'list',
        name: 'type',
        choices: ['pages', 'components'],
        default: 'pageComponents',
        message: '请选择文件创建目录',
      },
    ],
    actions: (data) => {
      const actions = [];
      const { name, type } = data;
      const lessName = camelias(name);
      const path = type === 'components' ? 'components' : 'pages';
      const className = `{styles.${name}}`;

      const lessActions = {
        type: 'add',
        path: `src/${path}/{{ name }}/index.less`,
        templateFile: 'templates/lessTemplates.hbs',
        data: {
          lessName: `.${lessName}`,
        },
      };
      const pageActions = {
        type: 'add',
        path: `src/${path}/{{ name }}/index.tsx`,
        templateFile: 'templates/pageTemplates.hbs',
        data: {
          name,
          className,
        },
      };
      const componentsActions = {
        type: 'add',
        path: `src/${path}/{{ name }}/index.tsx`,
        templateFile: 'templates/componentTemplates.hbs',
        data: {
          name,
        },
      };

      const typeList = {
        pages: pageActions,
        components: componentsActions,
      };

      actions.push(typeList[type]);
      return [...actions, lessActions];
    },
  });
};
