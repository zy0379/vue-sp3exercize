<template>
  <div>
    <div style="margin: 20px 5px">
      <!--前置图标 放大镜图标/输入框   prefix-icon -->
      <el-input v-model="data.input" style="width:240px" placeholder="请输入内容" :prefix-icon="Search" />{{data.input}}
      <!--后置图标 /日期选择  suffix-icon -->
      <el-input style="width:240px" placeholder="请选择日期" :suffix-icon="Calendar" />
      <!--  /文本域多行文本/type="textarea"-->
      <el-input type="textarea" v-model="data.descr" style="width: 300px;margin-top: 20px" placeholder="亲，输入一段描述"></el-input>
      <!--disabled（灰色背景禁用）和readonly（只读）可以只显示文本 -->
    </div>

    <div style="margin: 20px 5px">
      <!-- clearable可清空内容//multiple可多选但是根据名字多选-->
      <el-select
          v-model="data.value"
          placeholder="请选择水果"
          clearable
          multiple
          style="width: 200px"
      >
        <el-option
          v-for="item in data.option"
          :key="item"
          :label="item"
          :value="item"
        />
      </el-select>{{"你喜欢"+data.value+"?"}}
      <!--key绑定的数据必须额是唯一的，显示的数据是value-->
      <el-select
          v-model="data.arrvalue"
          placeholder="请选择水果"
          style="width: 200px"
      >
        <el-option
            v-for="item in data.options"
            :key="item.id"
            :label="item.name"
            :value="item.name"
        />
      </el-select>{{"如果换手机，你想换"+data.arrvalue+"?"}}
    </div>
    <div style="margin: 20px 0;display: flow">
      <el-radio-group v-model="radio">
        <el-radio :label="3">iphone</el-radio>
        <el-radio :label="6">huawei</el-radio>
        <el-radio :label="9">xiaomi</el-radio>
      </el-radio-group>
      <!--单选按钮组常用于页面切换    <el-radio-button>-->
      <span>
        <el-radio-group v-model="data.tag" style="margin-left: 20px">
        <el-radio-button label="我发布的内容" value="1"/>
        <el-radio-button label="我收藏的内容" value="2"/>
        <el-radio-button label="我点赞的内容" value="3"/>
      </el-radio-group>
      </span>
    </div>

    <div>
      <el-checkbox-group v-model="data.options">
        <el-checkbox v-for="item in data.options" :key="item.id" :label="item.name" :value="item.version"/>
      </el-checkbox-group>
    </div>

    <div style="margin: 20px 0">
      <img src="@/assets/微信图片_20230415015444.jpg" alt="" style="width:100px">
      <!--使用网络图片地址渲染图片，使用本地图片路径却无法渲染/想使用本地路径则需要先导入/预览:preview-src-list-->
      <el-image
          :src="img"
          style="width: 100px;margin-left: 20px"
          :preview-src-list="[img, 'https://ts3.tc.mm.bing.net/th/id/OIP-C.k4hCW2sAeJpNwDVgfunlqwHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3']"
      />
    </div>

    <div style="margin: 20px 0">
      <el-carousel height="400px" style="width: 80%">
        <el-carousel-item v-for="item in data.imgs" :key="item">
          <img style="width:100%;height:300px " :src="item" alt="">
        </el-carousel-item>
      </el-carousel>
    </div>
    <div>

    </div>

  </div>
</template>

<script setup>
import {ref, reactive} from "vue";
import {Calendar, Search} from "@element-plus/icons-vue";
import img from '@/assets/微信图片_20230415015444.jpg';
import l1 from '@/assets/l1.jfif'
import l2 from '@/assets/v2-3a1fb23e19b2448033a9b7333941f465_r.jpg'
import l3 from '@/assets/v2-27e8f29e6eb257f6f65df007c6966f12_1440w.webp'
import l4 from '@/assets/v2-78a7be86a7b668b5ef2670e01110a154_r.jpg'
import l5 from '@/assets/v2-a3cab7b5bb88b9eb83370f1ec3db6f86_1440w.webp'
import l6 from '@/assets/yd1qmigydt0.jpg'

const data = ref({
      input:"patience and...",
      descr:'',
      value:'',
      arrvalue:'',
      option:['apple','huawei','xiaomi'],
      options:[
        {id:1,name:"apple",version:"p70"},
        {id:2,name:"huawei",version:"17pro"},
        {id:3,name:"xiaomi",version:"17pro"},
        {id:3,name:"xiaomi",version:"15proMax"}
      ],
      tag:'',
      imgs:[l1,l2,l3,l4,l5,l6],
      url:''
})


</script>